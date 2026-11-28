/**
 * The contract the form hands to a template.
 *
 * `O` is what the screen put in that field's `props`; it arrives typed as `locals.props`,
 * so a template never has to reach back into the form to get it.
 *
 * @since 0.0.0
 */
import type * as Path from './Path'

/**
 * @since 0.0.0
 * @category Model
 */
export interface LocalsBase {
  readonly path: Path.Path
  readonly id: string
  readonly name: string
  readonly label: string | undefined
  readonly hasError: boolean
  readonly error: string | undefined
  readonly disabled: boolean
  /**
   * `false` when the field may be left empty: reached through `NullOr` / `optional`, or its
   * key may be absent (`optionalKey`, a decoding default).
   */
  readonly required: boolean
  readonly attrs: Readonly<Record<string, unknown>>
  readonly config: Readonly<Record<string, unknown>>
}

/**
 * @since 0.0.0
 * @category Model
 */
export type Locals<A, O = unknown> = LocalsBase & {
  readonly value: A
  readonly onChange: (value: A) => void
  readonly props: O
}

/**
 * Children, keyed by the form value; each is drawn the first time it is read, and once. An
 * open record while `V` is unknown.
 *
 * @since 0.0.0
 * @category Model
 */
export type Inputs<Dom, V> = unknown extends V
  ? Readonly<Record<string, Dom>>
  : { readonly [K in keyof V]-?: Dom }

/**
 * Locals of a container. Children arrive through `locals.inputs.pib`, drawn when read.
 *
 * @since 0.0.0
 * @category Model
 */
export type StructLocals<Dom, V = unknown, O = unknown> = LocalsBase & {
  readonly inputs: Inputs<Dom, V>
  readonly props: O
}

/**
 * @since 0.0.0
 * @category Model
 */
export type StructTemplate<Dom, V = unknown, O = unknown> = (
  locals: StructLocals<Dom, V, O>,
) => Dom

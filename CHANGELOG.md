# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project follows
[semantic versioning](https://semver.org/spec/v2.0.0.html).

While the major version is `0`, a minor bump may carry a breaking change.

## [Unreleased]

### Breaking

- `Validation.validate` takes only a schema whose decoding needs no services: `schema` is a
  `Schema.Codec<A, I, never, unknown>` and the `R` type parameter is gone. Before, such a
  schema compiled and `validate` threw at runtime. A schema with an asynchronous check still
  compiles and throws, since its type does not show that it waits.
- `Validation.fromParseError` is now `Validation.fromSchemaError`, after the
  `Schema.SchemaError` it takes; Effect 4 has no `ParseError`. The old name is gone.
- `Form.FieldOptions` is a closed type: what a template needs beyond the value goes in
  `props` and arrives as `locals.props` (before, any extra key was spread into the locals).
  A misspelt option such as `lable` is now a compile error. `Locals<V, O>` and
  `StructLocals<Dom, V, O>` carry `O` as `props`.
- `TypeInfo` is no longer exported, neither as `effect-form/TypeInfo` nor from the package
  root. It is the form's descent through Effect's AST, and the public API should not be tied
  to that AST; the form and `Validation` use it as before.

### Changed

- `effect` peer dependency is `^4.0.0` (was `~4.0.0 || ~4.1.0`), so a new Effect 4 minor no
  longer waits for an effect-form release. The form's annotations now sit under string keys
  (`effect-form/template`, `effect-form/message`, `effect-form/label`, `effect-form/attrs`),
  the way Effect takes annotations of its own, instead of symbols its types do not cover.
  The JSON Schema Effect generates is unchanged. `SchemaRepresentation` now carries `label`
  and `attrs` along; templates and messages, being functions, are still left out. CI also
  runs against the newest `effect`, on every push and once a week.
- `Form` draws a struct's field the first time the layout reads it from `locals.inputs`,
  and once. A field the layout leaves out, such as an `id` or a `_tag`, no longer needs a
  template, and its template, if it has one, does not run.

### Fixed

- `required` is `false` for a field whose key may be absent: under `Schema.optionalKey`, or
  with a decoding default (`Schema.withDecodingDefaultKey`, `Schema.withDecodingDefault`).
  Before, only `NullOr` and `optional` (a union with `undefined`) made a field optional, so
  such a field was drawn as required.

## [0.2.1] - 2026-11-28

### Changed

- `effect` peer dependency is `~4.0.0 || ~4.1.0` (was `~4.0.0`), so effect-form installs
  next to Effect 4.1. It is tested on 4.0.0, the lowest version the range allows, and on
  4.1.5, now the dev dependency; CI runs both on every Node version. The range still grows
  one minor at a time: the form keeps its annotations under symbol keys, which Effect's
  annotation types (keyed by string) do not cover, so each minor is checked before it is
  allowed.

## [0.2.0] - 2026-10-19

Requires Effect 4.0 (`effect` `~4.0.0`).

### Breaking

- `effect` peer dependency is `~4.0.0` (was `^3.19.15`), so the schemas passed in are
  Effect 4 schemas. TypeScript 5.9 or newer, as Effect 4 requires.
- ESM only, like Effect 4: `"type": "module"`, every `exports` entry is `{ types, default }`,
  and the CommonJS build and the `module` field are gone. `engines.node` is
  `^20.19.0 || >=22.12.0` (was `>=18.0.0`); `require('effect-form')` works only through
  Node's `require(esm)`.
- `Validation.fromParseError` takes Effect 4's `Schema.SchemaError`; Effect 4 has no
  `ParseError`. The `schema` of `Form.render` and `Validation.validate` is a `Schema.Codec`.

### Changed

- `Validation` — the messages Effect produces are Effect 4's wording, and a value that
  matches no member of a union is one issue, not one per member. A domain type's own
  message still overrides either.

## [0.1.0] - 2026-08-20

First public release.

### Added

- `Annotation` — `template`, `message`, `label`, `attrs` and their getters. A domain type
  carries its own widget and error message on the schema itself.
- `Form` — `make<Dom>()` returns `render(props)`. `Dom` is a type parameter, so a template
  may return whatever the application's UI is made of.
- `Validation` — `validate(schema, value)` returns either the decoded value or every issue,
  keyed by path, with the domain type's own messages applied over Effect's.
- `TypeInfo` — `getTypeInfo` descends through refinements, transformations, suspends and
  nullable unions to the domain type that carries the template, deriving `required` on the
  way.
- `Locals` — the contract a template receives, typed by the form value.
- `Path` — `equals`, `isPrefix`, `toId`, `toName`, `humanize`.

[unreleased]: https://github.com/savkelita/effect-form/compare/v0.2.1...HEAD
[0.2.1]: https://github.com/savkelita/effect-form/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/savkelita/effect-form/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/savkelita/effect-form/releases/tag/v0.1.0

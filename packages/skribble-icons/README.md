# @itshakemd/skribble-icons

Hand-drawn SVG icons as typed, tree-shakeable React components.

## Install

```sh
npm install @itshakemd/skribble-icons
```

React 18 or newer is required as a peer dependency.

## Use

```tsx
import { RocketIcon } from "@itshakemd/skribble-icons";

export function Example() {
  return <RocketIcon aria-label="Rocket" width={32} height={32} />;
}
```

Each icon also has a category-preserving subpath import. This is useful when you
want the import path to identify its source category:

```tsx
import { RocketIcon } from "@itshakemd/skribble-icons/icons/system-and-utility/rocket";
```

Components accept standard SVG props, support `ref`, and support the SVGR
`title` and `titleId` props. Set `width`, `height`, `className`, `color`, or
`aria-*` props as needed.

## Build from the source SVGs

The source SVGs stay in `app/skribble-icons/<category>/<icon>.svg`. From the
repository root, run:

```sh
npm run icons:build
```

The build uses SVGR and SVGO and writes ESM modules plus TypeScript declarations
to this package's ignored `dist/` directory. The package is ready for
`npm pack` or `npm publish --workspace=@itshakemd/skribble-icons` after building.

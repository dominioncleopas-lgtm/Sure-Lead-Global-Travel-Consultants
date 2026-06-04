---
name: Framer Motion TypeScript quirks
description: Type errors that appear in Variants when transition properties use plain strings.
---

## Rule
In Framer Motion `Variants` objects, any string property inside a `transition` object that maps to a union type must be narrowed with `as const`:

```ts
// WRONG — TS2322
const v = {
  show: { transition: { type: "spring", ease: "easeOut" } }
};

// CORRECT
const v = {
  show: { transition: { type: "spring" as const, ease: "easeOut" as const } }
};
```

Affected properties: `type` (`"spring"`, `"tween"`, `"inertia"`) and `ease` (any named easing string).
Cubic-bezier `number[]` arrays are also rejected by Framer Motion's `Easing` type; use a named string instead.

**Why:** Framer Motion's `Easing` type is a specific string union, not `string`. TypeScript infers string literals as `string` inside object literals unless `as const` is applied.

**How to apply:** Any time you write animation variants with a `transition` block, cast `type` and `ease` values with `as const`.

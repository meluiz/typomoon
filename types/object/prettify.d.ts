/**
 * Rebuilds `T` to force TypeScript to display its properties as a plain object.
 *
 * Useful when working with complex intersections and want friendlier IntelliSense output.
 *
 * @example
 * type WithMeta = { id: string } & { createdAt: Date };
 * type Readable = Prettify<WithMeta>;
 * // { id: string; createdAt: Date }
 */
export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

/**
 * Alias of `Prettify` kept for compatibility with other utility libraries.
 *
 * @example
 * type Raw = { id: string } & { email: string };
 * type Readable = Simplify<Raw>;
 */
export type Simplify<T> = Prettify<T>;

/**
 * Alias of `Prettify` that pairs nicely with mapped types expecting `Expand` semantics.
 *
 * @example
 * type Variant<T> = Expand<T & { kind: 'variant' }>;
 */
export type Expand<T> = Prettify<T>;

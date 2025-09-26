/**
 * Removes readonly modifiers from every property of `T`.
 *
 * Mirrors the mutable view returned by `Object.assign` or structured cloning.
 *
 * @example
 * type Config = { readonly id: string; readonly flag: boolean };
 * type MutableConfig = Writable<Config>;
 * // { id: string; flag: boolean }
 */
export type Writable<T> = { -readonly [K in keyof T]: T[K] };

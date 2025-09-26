import type { Prettify } from './prettify';

/**
 * Describes a simple string-keyed dictionary of values.
 *
 * Useful when modeling object maps without losing the specific value type.
 *
 * @example
 * type UserLookup = Dict<{ id: string }>;
 * // { [key: string]: { id: string } }
 */
export type Dict<T = any> = {
  [key: string]: T;
};

/**
 * Ensures every property in `T` (recursively) must be present and non-optional.
 *
 * Ideal for normalizing partially loaded data into a fully populated structure.
 *
 * @example
 * type MaybeConfig = { theme?: { mode?: string } };
 * type StrictConfig = DeepRequired<MaybeConfig>;
 * // { theme: { mode: string } }
 */
export type DeepRequired<T> = {
  [K in keyof T]-?: T[K] extends object ? DeepRequired<T[K]> : T[K];
};

/**
 * Combines `T` and `U`, letting properties from `U` override matching keys in `T`.
 *
 * Mirrors the behavior of spreading objects where the latter values take precedence.
 *
 * @example
 * type Base = { id: string; role: 'user' };
 * type Override = { role: 'admin' };
 * type Result = Merge<Base, Override>;
 * // { id: string; role: 'admin' }
 */
export type Merge<T, U> = Prettify<Omit<T, keyof U> & U>;

/**
 * Alias of `Merge` modeled after `Object.assign` semantics.
 *
 * @example
 * type Base = { id: string };
 * type Extra = { email: string };
 * type Result = Assign<Base, Extra>;
 * // { id: string; email: string }
 */
export type Assign<T, U> = Prettify<Omit<T, keyof U> & U>;

/**
 * Extracts the keys of `T` whose values are assignable to `U`.
 *
 * Helpful for building utilities that react to certain property shapes.
 *
 * @example
 * type User = { id: string; age: number; active: boolean };
 * type BooleanKeys = KeysOfType<User, boolean>;
 * // 'active'
 */
export type KeysOfType<T, U> = {
  [K in keyof T]: T[K] extends U ? K : never;
}[keyof T];

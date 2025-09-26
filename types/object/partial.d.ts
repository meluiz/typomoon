/**
 * Creates a version of `T` where the selected keys are optional while the rest stay required.
 *
 * Handy when building patch operations that only allow certain fields to be omitted.
 *
 * @example
 * type User = { id: string; email: string; name: string };
 * type UserDraft = PartialBy<User, 'email' | 'name'>;
 * // { id: string; email?: string; name?: string }
 */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Recursively marks every property of `T` as optional.
 *
 * Ideal for nested update payloads where any depth can be omitted.
 *
 * @example
 * type Settings = { theme: { mode: 'light' | 'dark'; accent: string } };
 * type SettingsPatch = PartialDeep<Settings>;
 * // { theme?: { mode?: 'light' | 'dark'; accent?: string } }
 */
export type PartialDeep<T> = {
  [K in keyof T]?: T[K] extends object ? PartialDeep<T[K]> : T[K];
};

/**
 * Makes every property in `T` optional, except for the keys listed in `K`.
 *
 * Helpful when some fields always need to be present but everything else may be omitted.
 *
 * @example
 * type User = { id: string; email: string; name: string };
 * type MandatoryId = PartialExcept<User, 'id'>;
 * // { id: string; email?: string; name?: string }
 */
export type PartialExcept<T, K extends keyof T> = Partial<T> & Pick<T, K>;

/**
 * Converts every property of `T` into an optional field that can also be `null`.
 *
 * Useful when representing database row updates where unspecified fields or explicit nulls both matter.
 *
 * @example
 * type Profile = { bio: string; avatar: string };
 * type ProfilePatch = PartialNullable<Profile>;
 * // { bio?: string | null; avatar?: string | null }
 */
export type PartialNullable<T> = {
  [K in keyof T]?: T[K] | null;
};

/**
 * Keeps properties outside `K` required, but allows the selected keys to be optional and accept `null`.
 *
 * A good fit for forms where only specific fields can be cleared explicitly.
 *
 * @example
 * type Profile = { bio: string; avatar: string; email: string };
 * type Editable = PartialNullableBy<Profile, 'bio' | 'avatar'>;
 * // { email: string; bio?: string | null; avatar?: string | null }
 */
export type PartialNullableBy<T, K extends keyof T> = Omit<T, K> & {
  [P in K]?: T[P] | null;
};

/**
 * Marks every property of `T` as optional and permits `undefined` explicitly.
 *
 * Great for serialization layers where omitting a value and passing `undefined` must be distinguishable.
 *
 * @example
 * type Flags = { featureA: boolean; featureB: boolean };
 * type FlagsPatch = PartialWithUndefined<Flags>;
 * // { featureA?: boolean | undefined; featureB?: boolean | undefined }
 */
export type PartialWithUndefined<T> = {
  [K in keyof T]?: T[K] | undefined;
};

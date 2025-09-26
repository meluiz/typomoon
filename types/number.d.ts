/**
 * Represents a numeric value that can be either a `number` or a `bigint`.
 *
 * Useful for generic operations that support both standard and high-precision numbers.
 *
 * @example
 * function double(value: Numeric): Numeric {
 *   return typeof value === 'bigint' ? value * 2n : value * 2;
 * }
 *
 * double(10);     // 20
 * double(10n);    // 20n
 */
export type Numeric = number | bigint;

/**
 * Represents the literal zero in both `number` (`0`) and `bigint` (`0n`) forms.
 *
 * Useful when explicitly checking or enforcing zero values, regardless of numeric type.
 *
 * @example
 * function isZero(value: Numeric): value is Zero {
 *   return value === 0 || value === 0n;
 * }
 *
 * isZero(0);    // true
 * isZero(0n);   // true
 * isZero(1);    // false
 */
export type Zero = 0 | 0n;

/**
 * Represents a safe numeric input, either as a `number` or a string that can be parsed as a number.
 *
 * Ideal for APIs or form inputs where numeric values may be provided as strings.
 *
 * @example
 * function parseSafeNumber(value: NumberSafe): number {
 *   return typeof value === 'string' ? parseFloat(value) : value;
 * }
 *
 * parseSafeNumber("42");  // 42
 * parseSafeNumber(42);    // 42
 */
export type NumberSafe = number | `${number}`;

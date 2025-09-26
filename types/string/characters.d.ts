/**
 * Represents any uppercase ASCII letter from `A` to `Z`.
 *
 * @example
 * const first: LetterUppercase = 'A';
 */
export type LetterUppercase =
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'I'
  | 'J'
  | 'K'
  | 'L'
  | 'M'
  | 'N'
  | 'O'
  | 'P'
  | 'Q'
  | 'R'
  | 'S'
  | 'T'
  | 'U'
  | 'V'
  | 'W'
  | 'X'
  | 'Y'
  | 'Z';

/**
 * Represents any lowercase ASCII letter from `a` to `z`.
 *
 * @example
 * const code: LetterLowercase = 'g';
 */
export type LetterLowercase =
  | 'a'
  | 'b'
  | 'c'
  | 'd'
  | 'e'
  | 'f'
  | 'g'
  | 'h'
  | 'i'
  | 'j'
  | 'k'
  | 'l'
  | 'm'
  | 'n'
  | 'o'
  | 'p'
  | 'q'
  | 'r'
  | 's'
  | 't'
  | 'u'
  | 'v'
  | 'w'
  | 'x'
  | 'y'
  | 'z';

/**
 * Represents a single digit character from `'0'` to `'9'`.
 *
 * @example
 * const seventh: DigitCharacter = '7';
 */
export type DigitCharacter = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';

/**
 * Union of uppercase letters, lowercase letters, and digits.
 *
 * Ideal for validating tokens or IDs that accept the common alphanumeric set.
 *
 * @example
 * function isAlphanumeric(char: string): char is Alphanumeric {
 *   return /[A-Za-z0-9]/.test(char);
 * }
 */
export type Alphanumeric = LetterUppercase | LetterLowercase | DigitCharacter;

/**
 * ValidationCode
 *
 * Validator'lar kullanıcıya doğrudan mesaj döndürmez.
 * Sadece ValidationCode döndürür.
 * Mesaj üretme işi resolver katmanının sorumluluğundadır.
 */

export const ValidationCode = {
  // Common
  OK: "OK",
  REQUIRED: "REQUIRED",

  // Character
  INVALID_CHARACTER: "INVALID_CHARACTER",

  // Number
  INVALID_NUMBER: "INVALID_NUMBER",
  OUT_OF_RANGE: "OUT_OF_RANGE",

  // Coordinate
  INVALID_COORDINATE_FORMAT: "INVALID_COORDINATE_FORMAT",
  MULTIPLE_DECIMAL_SEPARATOR: "MULTIPLE_DECIMAL_SEPARATOR",
  INVALID_MINUS_POSITION: "INVALID_MINUS_POSITION",
} as const;

export type ValidationCode =
  (typeof ValidationCode)[keyof typeof ValidationCode];
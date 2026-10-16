export const ValidationCode = {

  NONE: "VAL-000",

  INVALID_CHARACTER: "VAL-101",

  INVALID_NUMBER_FORMAT: "VAL-102",

  INVALID_COORDINATE: "VAL-201",

  OUT_OF_RANGE: "VAL-202",

} as const;

export type ValidationCode =
  typeof ValidationCode[keyof typeof ValidationCode];
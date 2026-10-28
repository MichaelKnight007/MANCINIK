import { ValidationCode } from "../codes/ValidationCode";

export const trValidationMessages: Record<ValidationCode, string> = {
  // Common

  [ValidationCode.OK]: "",

  [ValidationCode.REQUIRED]:
    "Bu alan zorunludur.",

  // Character

  [ValidationCode.INVALID_CHARACTER]:
    "Sadece rakam, '.', ',' ve '-' karakterleri kullanılabilir.",

  // Number

  [ValidationCode.INVALID_NUMBER]:
    "Geçerli bir sayı giriniz.",

  [ValidationCode.OUT_OF_RANGE]:
    "Girilen değer izin verilen aralıkta değildir.",

  // Coordinate

  [ValidationCode.INVALID_COORDINATE_FORMAT]:
    "Geçersiz koordinat formatı.",

  [ValidationCode.MULTIPLE_DECIMAL_SEPARATOR]:
    "Birden fazla ondalık ayırıcı kullanılamaz.",

  [ValidationCode.INVALID_MINUS_POSITION]:
    "Eksi işareti yalnızca başta kullanılabilir.",
};
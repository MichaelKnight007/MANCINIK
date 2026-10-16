import { ValidationCode } from "../../validation";

export const validationMessagesTR = {

  [ValidationCode.NONE]: "",

  [ValidationCode.INVALID_CHARACTER]:
    "Sadece rakam, nokta (.), virgül (,) ve eksi (-) kullanılabilir.",

  [ValidationCode.INVALID_NUMBER_FORMAT]:
    "Girilen sayı biçimi geçersiz.",

  [ValidationCode.INVALID_COORDINATE]:
    "Koordinat değeri geçersiz.",

  [ValidationCode.OUT_OF_RANGE]:
    "Girilen değer izin verilen aralığın dışında.",

};
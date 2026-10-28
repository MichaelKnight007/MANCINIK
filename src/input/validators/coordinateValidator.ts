import {
  ValidationCode,
  type ValidationCode as ValidationCodeType,
} from "../../feedback/codes/ValidationCode";

export default function coordinateValidator(
  value: string
): ValidationCodeType {

  // Boş bırakılabilir
  if (value === "") {
    return ValidationCode.OK;
  }

  // Kullanıcı sadece "-" yazmış olabilir
  if (value === "-") {
    return ValidationCode.OK;
  }

  // Nokta ve virgül birlikte kullanılamaz
  if (value.includes(".") && value.includes(",")) {
    return ValidationCode.INVALID_COORDINATE_FORMAT;
  }

  // Birden fazla nokta olamaz
  if ((value.match(/\./g) ?? []).length > 1) {
    return ValidationCode.MULTIPLE_DECIMAL_SEPARATOR;
  }

  // Birden fazla virgül olamaz
  if ((value.match(/,/g) ?? []).length > 1) {
    return ValidationCode.MULTIPLE_DECIMAL_SEPARATOR;
  }

  // Eksi yalnızca ilk karakter olabilir
  if (value.lastIndexOf("-") > 0) {
    return ValidationCode.INVALID_MINUS_POSITION;
  }

  // Birden fazla eksi olamaz
  if ((value.match(/-/g) ?? []).length > 1) {
    return ValidationCode.INVALID_MINUS_POSITION;
  }

  return ValidationCode.OK;
}
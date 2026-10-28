import type { ValidationCode } from "../codes/ValidationCode";
import { trValidationMessages } from "../messages/tr";

export default function validationResolver(
  code: ValidationCode
): string {
  return trValidationMessages[code] ?? "";
}
import { ValidationCode } from "../codes/ValidationCodes";
import type { ValidationResult } from "../types/ValidationResult";

export function validateNumericCharacter(
  character: string
): ValidationResult {

  return {

    valid: true,

    code: ValidationCode.NONE,

  };

}
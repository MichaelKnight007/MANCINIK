import type { ValidationCode } from "../codes/ValidationCodes";

export interface ValidationResult {

  valid: boolean;

  code: ValidationCode;

}
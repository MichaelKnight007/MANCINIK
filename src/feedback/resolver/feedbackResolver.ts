import type { ValidationCode } from "../codes/ValidationCode";

import validationResolver from "./validationResolver";

/**
 * Feedback sisteminin tek giriş noktası.
 *
 * UI katmanı yalnızca bu fonksiyonu kullanır.
 * İçeride hangi resolver'ın çalıştığını bilmez.
 */

export function getValidationMessage(
  code: ValidationCode
): string {
  return validationResolver(code);
}
export function isCoordinateCharacter(char: string): boolean {
  return /^[0-9.,-]$/.test(char);
}
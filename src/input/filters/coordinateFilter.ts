export default function coordinateFilter(
  value: string
): string {
  return value.replace(/[^0-9.,-]/g, "");
}
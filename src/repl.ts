export function cleanInput(input: string): string[] {
  input = input.trim();
  const isEmpty = input.length === 0;
  if (isEmpty) return [];
  return input.split(/\s+/).map((word) => word.trim().toLowerCase());
}

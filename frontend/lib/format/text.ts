export function joinNonEmptyText(values: Array<string | null | undefined>, separator = ' · '): string {
  return values.map((value) => value?.trim()).filter(Boolean).join(separator);
}

export function formatWorkingHours(from: string | null, to: string | null): string | null {
  if (!from || !to) return null;
  return `${from.slice(0, 5)} - ${to.slice(0, 5)}`;
}

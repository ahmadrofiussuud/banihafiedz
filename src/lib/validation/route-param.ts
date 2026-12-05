export function requireRouteParam(value: string, name: string): string {
  const normalized = value.trim();

  if (!normalized) {
    throw new Error(`Parameter route ${name} wajib tersedia.`);
  }

  return normalized;
}

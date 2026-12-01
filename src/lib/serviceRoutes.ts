export function servicePathFromId(id: string): string {
  const normalizedId = id.trim();
  return normalizedId ? `/servicos/${encodeURIComponent(normalizedId)}` : "";
}

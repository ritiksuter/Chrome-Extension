export function truncate(text: string, max = 140) {
  return text.length > max ? text.slice(0, max - 1) + "…" : text;
}

/** Flat builder lists carry a `group` name; menus and the footer show them as columns, in first-seen order. */
export function groupBy<T extends { group: string }>(items: T[]): Array<{ title: string; items: T[] }> {
  const map = new Map<string, T[]>()
  for (const item of items) map.set(item.group, [...(map.get(item.group) ?? []), item])
  return [...map].map(([title, list]) => ({ title, items: list }))
}

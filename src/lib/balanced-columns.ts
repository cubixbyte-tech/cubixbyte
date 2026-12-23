/** Contiguous, stable partition; balances link rows plus group headings. */
export function balancedColumns<T>(
  items: readonly T[],
  count: number,
  weight: (item: T) => number,
): T[][] {
  if (!items.length || count < 1) return [];
  const columns = Math.min(Math.floor(count), items.length);
  let best: T[][] = [],
    score = Infinity;
  function visit(start: number, groups: T[][]) {
    if (groups.length === columns - 1) {
      const result = [...groups, items.slice(start)];
      const heights = result.map((group) =>
        group.reduce((sum, item) => sum + weight(item), 0),
      );
      const mean = heights.reduce((a, b) => a + b, 0) / columns;
      const next = heights.reduce((sum, value) => sum + (value - mean) ** 2, 0);
      if (next < score) {
        score = next;
        best = result;
      }
      return;
    }
    for (
      let end = start + 1;
      end <= items.length - (columns - groups.length - 1);
      end++
    )
      visit(end, [...groups, items.slice(start, end)]);
  }
  visit(0, []);
  return best;
}

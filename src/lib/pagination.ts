// Counts let callers stop without an extra empty request, even with a smaller API row cap.
export async function collectPages<T>(fetchPage: (offset: number) => Promise<T[] | { rows: T[]; total: number | null }>): Promise<T[]> {
  const rows: T[] = []
  for (;;) {
    const result = await fetchPage(rows.length)
    const page = Array.isArray(result) ? result : result.rows
    if (page.length === 0) return rows
    rows.push(...page)
    if (!Array.isArray(result) && result.total !== null && rows.length >= result.total) return rows
  }
}

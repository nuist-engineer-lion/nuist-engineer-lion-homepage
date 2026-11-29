export function isMemberPage(relativePath: string): boolean {
  return /^archive\/members\/(current|alumni)\/[^/]+\.md$/.test(relativePath)
}

const DEFAULT_REDIRECT = "/dashboard";
const PROTOCOL_PATTERN = /[a-z][a-z\d+.-]*:/i;

export function getSafeRedirect(
  next: string | null | undefined,
): string {
  if (
    !next ||
    !next.startsWith("/") ||
    next.startsWith("//") ||
    next.includes("\\") ||
    PROTOCOL_PATTERN.test(next)
  ) {
    return DEFAULT_REDIRECT;
  }

  return next;
}

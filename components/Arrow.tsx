/** A text arrow that points the other way in Hebrew. */
export function Arrow({ children }: { children: string }) {
  return <span aria-hidden className="inline-block rtl:-scale-x-100">{children}</span>;
}

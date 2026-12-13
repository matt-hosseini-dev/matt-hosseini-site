/** Section marker styled like a yellow DACH hiking sign. */
export function Sign({ children }: { children: React.ReactNode }) {
  return (
    <p className="sign">
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
        <circle cx="7" cy="7" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="7" cy="7" r="2" fill="currentColor" />
      </svg>
      {children}
    </p>
  );
}

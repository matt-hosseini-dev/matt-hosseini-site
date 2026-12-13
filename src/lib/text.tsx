import { Fragment, type ReactNode } from "react";

/** Render **marked** words as <strong> spans. Copy uses this sparingly in headlines. */
export function rich(text: string, className = "mark"): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className={className}>
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function plain(text: string): string {
  return text.replace(/\*\*/g, "");
}

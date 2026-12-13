"use client";

import { useState } from "react";

/** A recommendation quote: long ones show three lines and a "Read more" toggle. */
export function Quote({ text, more, less }: { text: string; more: string; less: string }) {
  const [open, setOpen] = useState(false);
  const long = text.length > 150;
  return (
    <blockquote className="person__quote" lang="en" data-open={!long || open}>
      <p>“{text}”</p>
      {long ? (
        <button type="button" className="person__more" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? less : more}
        </button>
      ) : null}
    </blockquote>
  );
}

"use client";

import { useRef, type PointerEvent } from "react";

/**
 * The portrait sits in the site's glacier duotone. A round lens follows the pointer or finger
 * and shows the original colour photo underneath; pressing (or a tap on touch) opens the lens
 * to the whole photo. The frame tilts a little toward the pointer.
 */
export function Photo({ src, alt }: { src: string; alt: string }) {
  const frame = useRef<HTMLDivElement>(null);

  const place = (e: PointerEvent<HTMLDivElement>) => {
    const el = frame.current!;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--px", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--py", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--tx", `${((y - 0.5) * -8).toFixed(2)}deg`);
    el.style.setProperty("--ty", `${((x - 0.5) * 10).toFixed(2)}deg`);
  };

  return (
    <div
      ref={frame}
      className="photo"
      data-state="rest"
      onPointerEnter={(e) => {
        place(e);
        e.currentTarget.dataset.state = e.pointerType === "mouse" ? "lens" : "full";
      }}
      onPointerMove={place}
      onPointerDown={(e) => {
        place(e);
        e.currentTarget.dataset.state = "full";
      }}
      onPointerUp={(e) => {
        if (e.pointerType === "mouse") e.currentTarget.dataset.state = "lens";
      }}
      onPointerLeave={(e) => {
        e.currentTarget.dataset.state = "rest";
      }}
    >
      <div className="photo__tilt">
        <img className="photo__duo" src={src} alt={alt} width={720} height={900} loading="lazy" />
        <img className="photo__color" src={src} alt="" width={720} height={900} loading="lazy" aria-hidden="true" />
        <span className="photo__ring" aria-hidden="true" />
      </div>
    </div>
  );
}

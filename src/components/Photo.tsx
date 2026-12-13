"use client";

/**
 * The portrait sits in the site's glacier duotone. On hover (or a tap on touch) the original
 * colour photo develops over it from the bottom up, the frame lifts, and a light sweep crosses
 * the glass once. Not pointer-driven: one calm, complete animation.
 */
export function Photo({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      className="photo"
      data-on="false"
      onClick={(e) => {
        const el = e.currentTarget;
        el.dataset.on = el.dataset.on === "true" ? "false" : "true";
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") e.currentTarget.dataset.on = "false";
      }}
    >
      <div className="photo__frame">
        <img className="photo__duo" src={src} alt={alt} width={720} height={900} loading="lazy" />
        <img className="photo__color" src={src} alt="" width={720} height={900} loading="lazy" aria-hidden="true" />
        <span className="photo__shine" aria-hidden="true" />
      </div>
    </div>
  );
}

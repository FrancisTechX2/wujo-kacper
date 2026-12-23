"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll positions that line each card up with the page's left margin (the
 * track's inline padding), clamped to the scroll range.
 */
function snapPositions(track: HTMLElement) {
  const max = track.scrollWidth - track.clientWidth;
  const items = Array.from(track.children);
  const first = items[0]?.getBoundingClientRect().left ?? 0;
  return items.map((item) => Math.min(max, item.getBoundingClientRect().left - first));
}

function nearestIndex(positions: number[], scrollLeft: number) {
  return positions.reduce(
    (best, position, index) =>
      Math.abs(position - scrollLeft) < Math.abs(positions[best] - scrollLeft) ? index : best,
    0,
  );
}

type CarouselProps = {
  /** Section id, used for in-page links like "#classes". */
  id: string;
  size: "giant" | "x-large";
  lightTitle: string;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function Carousel({ id, size, lightTitle, title, children, footer }: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);

  // The arrow that has nowhere to go looks and reads as unavailable.
  const [ends, setEnds] = useState({ start: true, end: false });
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const start = track.scrollLeft <= 1;
      const end = track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;
      setEnds((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    };
    const resize = new ResizeObserver(update);
    resize.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, []);

  const step = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const positions = snapPositions(track);
    if (!positions.length) return;
    const next = Math.min(positions.length - 1, Math.max(0, nearestIndex(positions, track.scrollLeft) + direction));
    track.scrollTo({ left: positions[next], behavior: "smooth" });
  };

  return (
    <section className={`carousel carousel--${size}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="container carousel__head">
        <h2 className="carousel__title" id={`${id}-title`}>
          <span className="carousel__light">{lightTitle}</span>
          <br />
          <span className="scribble scribble--yellow">{title}</span>
        </h2>
        <div className="carousel__controls">
          <button
            type="button"
            className="carousel__btn carousel__btn--prev"
            aria-label="Poprzednie"
            aria-disabled={ends.start}
            onClick={() => step(-1)}
          />
          <button type="button" className="carousel__btn" aria-label="Następne" aria-disabled={ends.end} onClick={() => step(1)} />
        </div>
      </div>
      <div className="carousel__viewport">
        <ul className="carousel__track" ref={trackRef}>
          {children}
        </ul>
      </div>
      {footer}
    </section>
  );
}

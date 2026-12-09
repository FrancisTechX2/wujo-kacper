"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Scroll positions that center each card in the track, clamped to the scroll
 * range. The first and last cards align to the track edges.
 */
function snapPositions(track: HTMLElement) {
  const max = track.scrollWidth - track.clientWidth;
  const origin = track.getBoundingClientRect().left - track.scrollLeft;
  const items = Array.from(track.children);
  return items.map((item, index) => {
    if (index === 0) return 0;
    if (index === items.length - 1) return max;
    const rect = item.getBoundingClientRect();
    const centered = rect.left - origin + rect.width / 2 - track.clientWidth / 2;
    return Math.min(max, Math.max(0, centered));
  });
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

  // On load, scroll to the second card so the first one peeks in from the left.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const positions = snapPositions(track);
    if (positions.length > 2 && track.scrollLeft === 0) {
      track.scrollTo({ left: positions[1], behavior: "instant" });
    }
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
            onClick={() => step(-1)}
          />
          <button type="button" className="carousel__btn" aria-label="Następne" onClick={() => step(1)} />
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

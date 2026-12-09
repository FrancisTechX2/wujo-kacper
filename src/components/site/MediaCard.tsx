import type { CSSProperties } from "react";
import type { CarouselCard } from "@/content/site";

type MediaCardProps = CarouselCard & {
  /** CSS aspect ratio of the image; 16 / 9 unless set. */
  aspect?: string;
};

/** Card used by the carousels. The "View" link's ::before covers the whole card. */
export function MediaCard({ href, image, title, meta, blurb, aspect }: MediaCardProps) {
  return (
    <li>
      <article className="media-card" style={aspect ? ({ "--media-aspect": aspect } as CSSProperties) : undefined}>
        <a className="media-card__media" href={href} tabIndex={-1} aria-hidden>
          <img src={image.src} alt="" loading="lazy" decoding="async" />
        </a>
        <div className="media-card__body">
          {meta ? <p className="media-card__date">{meta}</p> : null}
          <h3 className="media-card__title">
            <a href={href}>{title}</a>
          </h3>
          {blurb ? <p className="media-card__blurb">{blurb}</p> : null}
          <a className="media-card__more link-arrow" href={href}>
            Zobacz
          </a>
        </div>
      </article>
    </li>
  );
}

import { featured } from "@/content/site";

/** Image + text block for a highlighted product, collaboration or announcement. */
export function Featured() {
  return (
    <section className="collab" aria-labelledby="featured-title">
      <div className="collab__cols">
        <div className="collab__media">
          <img
            src={featured.image.src}
            alt={featured.image.alt}
            width={featured.image.width}
            height={featured.image.height}
            loading="lazy"
          />
        </div>
        <div className="collab__text">
          <h2 className="collab__title" id="featured-title">
            {featured.title}
          </h2>
          {featured.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="collab__cta">
            <a className="btn btn--primary" href={featured.button.href}>
              {featured.button.label}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

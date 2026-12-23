import { about } from "@/content/site";

export function About() {
  return (
    <section className="band about" id="about" aria-labelledby="about-title">
      <div className="about__cols">
        <div className="about__body">
          <h2 className="about__title" id="about-title">
            <span className="about__light">{about.titleLight}</span>
            <br />
            <span className="scribble">{about.name}</span>
          </h2>
          <div className="about__text">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="about__more">
              <a className="link-arrow" href={about.moreLink.href}>
                {about.moreLink.label}
              </a>
            </p>
          </div>
        </div>
        <div className="about__photo">
          <img
            src={about.photo.src}
            alt={about.photo.alt}
            width={about.photo.width}
            height={about.photo.height}
            loading="lazy"
          />
        </div>
      </div>
      <div className="about__links">
        <hr />
        <div className="about__buttons">
          {about.buttons.map((button, index) => (
            <a className={index === 0 ? "btn btn--primary" : "btn btn--outline"} href={button.href} key={button.label}>
              {button.label}
            </a>
          ))}
        </div>
        <hr />
      </div>
    </section>
  );
}

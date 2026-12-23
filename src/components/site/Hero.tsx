import type { CSSProperties } from "react";
import { hero } from "@/content/site";

export function Hero() {
  const { feature } = hero;
  return (
    <section className="band band--hero home-hero">
      <div className="home-hero__inner">
        <div className="home-hero__top">
          <div className="home-hero__portrait" aria-hidden>
            <img
              src={hero.portrait.src}
              alt=""
              width={hero.portrait.width}
              height={hero.portrait.height}
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="home-hero__text">
            <h1 className="home-hero__title">
              {hero.titleBefore} <span className="scribble">{hero.titleHighlight}</span>
              {hero.showWaveEmoji ? (
                <>
                  {" "}
                  <span className="emoji" role="img" aria-label="Machająca dłoń">
                    👋
                  </span>
                </>
              ) : null}
            </h1>
            <p className="home-hero__intro">{hero.intro}</p>
            <div className="home-hero__buttons">
              {hero.buttons.map((button, index) => (
                <a className={index === 0 ? "btn btn--primary" : "btn btn--outline"} href={button.href} key={button.label}>
                  {button.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="home-hero__feature card arrow-top-right">
          <div>
            <img
              className="home-hero__feature-logo"
              src={feature.logo.src}
              alt={feature.logo.alt}
              width={feature.logo.width}
              height={feature.logo.height}
              loading="lazy"
            />
            <p className="home-hero__feature-lead">{feature.lead}</p>
            <p>{feature.text}</p>
            <p className="home-hero__feature-cta">
              <a className="btn btn--outline" href={feature.button.href}>
                {feature.button.label}
              </a>
            </p>
          </div>
          <img
            className="home-hero__feature-shot"
            src={feature.image.src}
            alt={feature.image.alt}
            width={feature.image.width}
            height={feature.image.height}
            loading="lazy"
          />
        </div>

        <div className="press" aria-label={hero.pressLabel}>
          <p className="press__label">{hero.pressLabel}</p>
          <ul className="press__list">
            {hero.press.map((logo, index) => (
              <li key={index}>
                <img
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  style={{ "--h": `${logo.height}px` } as CSSProperties}
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

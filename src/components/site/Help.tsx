import { help, type HelpCard as HelpCardData } from "@/content/site";
import { HelpIcon } from "./HelpIcons";

function HelpCard({ tone, title, blurb, link }: HelpCardData) {
  return (
    <article className={tone ? `help__card help__card--${tone}` : "help__card"}>
      {tone ? <HelpIcon tone={tone} /> : null}
      <h3 className="help__card-title">{title}</h3>
      {blurb ? <p className="help__card-blurb">{blurb}</p> : null}
      <p className="help__card-more">
        <a className="link-arrow help__link" href={link.href}>
          {link.label}
        </a>
      </p>
    </article>
  );
}

export function Help() {
  const left = help.cards.slice(0, 2);
  const right = help.cards.slice(2);
  return (
    <section className="help" aria-labelledby="help-title">
      <div className="help__cols">
        <div className="help__col">
          <h2 className="help__title" id="help-title">
            <span className="help__light">{help.titleLight}</span>
            <br />
            {help.titleBefore} <span className="circled">{help.titleHighlight}</span>
          </h2>
          {left.map((card) => (
            <HelpCard key={card.title} {...card} />
          ))}
        </div>
        <div className="help__col">
          {right.map((card) => (
            <HelpCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}

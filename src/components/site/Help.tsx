import { help, type HelpCard as HelpCardData } from "@/content/site";

/**
 * Stand-in for each card's illustration. Replace with your own inline SVG;
 * give any shape class="icon-highlight" to have it turn white on card hover.
 */
function IconPlaceholder() {
  return (
    <svg aria-hidden focusable="false" width="120" height="110" viewBox="0 0 120 110" fill="none">
      <rect x="2" y="2" width="116" height="106" rx="16" stroke="#8d8a91" strokeWidth="2" strokeDasharray="10 7" />
      <circle className="icon-highlight" cx="60" cy="47" r="20" fill="#ece5e1" />
      <text x="60" y="88" fill="#54505b" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="600" textAnchor="middle">
        Ikona
      </text>
    </svg>
  );
}

function HelpCard({ tone, title, blurb, link }: HelpCardData) {
  return (
    <article className={tone ? `help__card help__card--${tone}` : "help__card"}>
      {tone ? <IconPlaceholder /> : null}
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

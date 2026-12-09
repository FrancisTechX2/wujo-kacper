import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { footer, site } from "@/content/site";
import { SocialIcon } from "./icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__products">
        <ul className="products" aria-label="Produkty">
          {footer.products.map((product) => (
            <li className="products__item" key={product.title}>
              <a className="products__tile" href={product.href} tabIndex={-1} aria-hidden>
                <img
                  src={product.image.src}
                  alt=""
                  width={product.image.width}
                  height={product.image.height}
                  style={{ "--w": `${product.image.width}px` } as CSSProperties}
                  loading="lazy"
                />
              </a>
              <h3 className="products__title">
                <a href={product.href}>{product.title}</a>
              </h3>
              <p className="products__blurb">{product.blurb}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="container site-footer__main">
        <hr className="site-footer__rule" />
        <div className="site-footer__inner">
          <div className="site-footer__grid">
            <div className="site-footer__brand">
              <Link className="site-footer__logo" href="/" aria-label={`${site.name} – strona główna`}>
                <img
                  src={footer.logo.src}
                  alt={footer.logo.alt}
                  width={footer.logo.width}
                  height={footer.logo.height}
                  loading="lazy"
                />
              </Link>
              <p className="site-footer__copy">{footer.copyright}</p>
              <ul className="site-footer__social" aria-label="Media społecznościowe">
                {footer.socials.map(({ network, href }) => (
                  <li key={network}>
                    <a href={href} rel="noopener" aria-label={network}>
                      <SocialIcon network={network} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="site-footer__links">
              {footer.columns.map((column) => (
                <nav className="site-footer__col" aria-label={column.heading} key={column.heading}>
                  <p className="site-footer__heading">{column.heading}</p>
                  <ul>
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <a href={link.href}>{link.label}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>
          <hr className="site-footer__rule site-footer__rule--lower" />
          <p className="site-footer__legal">
            {footer.legal.map((link, index) => (
              <Fragment key={link.label}>
                {index > 0 ? (
                  <span className="site-footer__sep" aria-hidden>
                    /
                  </span>
                ) : null}
                <a href={link.href}>{link.label}</a>
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}

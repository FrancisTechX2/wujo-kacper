"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { newsletter } from "@/content/site";

/**
 * Newsletter signup form. It is not connected to an email service yet:
 * submitting only shows `newsletter.pendingMessage`. To connect one, replace
 * the body of onSubmit with a call to your provider (ConvertKit, Mailchimp,
 * Beehiiv, a server action, ...).
 */
function SubscribeForm({ id }: { id: string }) {
  const [status, setStatus] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    if (typeof email !== "string" || !email) return;
    setStatus(newsletter.pendingMessage);
  };

  return (
    <form className="subscribe-form subscribe-form--pill subscribe-form--tint" onSubmit={onSubmit}>
      <div className="subscribe-form__fields">
        <label className="visually-hidden" htmlFor={id}>
          Adres e-mail
        </label>
        <input
          className="subscribe-form__input"
          id={id}
          type="email"
          name="email"
          placeholder={newsletter.inputPlaceholder}
          required
          autoComplete="email"
        />
        <button
          className="subscribe-form__button"
          type="submit"
          style={{ "--chars": newsletter.button.length } as CSSProperties}
        >
          {newsletter.button}
        </button>
      </div>
      <p className="subscribe-form__status" role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
}

export function Newsletter() {
  return (
    <section className="subscribe-band" id="newsletter" aria-labelledby="newsletter-title">
      <div className="subscribe-band__band">
        <div className="subscribe-band__card">
          <div className="subscribe-band__intro">
            <h2 className="subscribe-band__title" id="newsletter-title">
              <span className="subscribe-band__sub">{newsletter.titleSmall}</span>
              <span className="subscribe-band__name">{newsletter.titleName}</span>
            </h2>
            <p className="subscribe-band__count">
              {newsletter.countBefore} <strong>{newsletter.countBold}</strong>
            </p>
            <div className="subscribe-band__proof">
              <img
                src={newsletter.avatars.src}
                alt=""
                width={newsletter.avatars.width}
                height={newsletter.avatars.height}
                loading="lazy"
                className="subscribe-band__avatars"
              />
              <div>
                <img
                  src={newsletter.rating.src}
                  alt={newsletter.rating.alt}
                  width={newsletter.rating.width}
                  height={newsletter.rating.height}
                  loading="lazy"
                  className="subscribe-band__stars"
                />
                <p className="subscribe-band__reviews">{newsletter.reviews}</p>
              </div>
            </div>
          </div>
          <div className="subscribe-band__form">
            <p className="subscribe-band__blurb">{newsletter.blurb}</p>
            <SubscribeForm id="newsletter-email" />
            <p className="subscribe-band__note">
              {newsletter.note} <a href={newsletter.privacyLink.href}>{newsletter.privacyLink.label}</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

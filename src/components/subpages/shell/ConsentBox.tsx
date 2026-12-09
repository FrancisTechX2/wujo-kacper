// Cookie preferences dialog opened from the footer "Ustawienia cookies" link.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function ConsentBox() {
  return (
    <>
      <dialog className="consent-box" id="consent-box" aria-labelledby="consent-box-title">
        <form method="dialog" className="consent-box__inner">
          <div className="consent-box__head">
            <h2 className="consent-box__title" id="consent-box-title">
              Dostosuj ustawienia zgód
            </h2>
            <button type="submit" className="consent-box__close" aria-label="Zamknij">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="consent-box__body">
            <p>
              Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
            </p>
            <p>
              Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
            </p>
            <p>
              Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
            </p>
            <p>
              Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
            </p>
            <ul className="consent-box__kinds">
              <li className="consent-kind">
                <div className="consent-kind__row">
                  <label className="consent-kind__name" htmlFor="consent-n">
                    Niezbędne
                  </label>
                  <span className="consent-kind__always">
                    Zawsze aktywne
                  </span>
                </div>
                <p className="consent-kind__text">
                  Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
                </p>
              </li>
              <li className="consent-kind">
                <div className="consent-kind__row">
                  <label className="consent-kind__name" htmlFor="consent-f">
                    Funkcjonalne
                  </label>
                  <input className="consent-kind__switch" type="checkbox" role="switch" id="consent-f" data-kind="f" />
                </div>
                <p className="consent-kind__text">
                  Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
                </p>
              </li>
              <li className="consent-kind">
                <div className="consent-kind__row">
                  <label className="consent-kind__name" htmlFor="consent-a">
                    Analityczne
                  </label>
                  <input className="consent-kind__switch" type="checkbox" role="switch" id="consent-a" data-kind="a" />
                </div>
                <p className="consent-kind__text">
                  Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
                </p>
              </li>
              <li className="consent-kind">
                <div className="consent-kind__row">
                  <label className="consent-kind__name" htmlFor="consent-m">
                    Reklamowe
                  </label>
                  <input className="consent-kind__switch" type="checkbox" role="switch" id="consent-m" data-kind="m" />
                </div>
                <p className="consent-kind__text">
                  Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
                </p>
              </li>
            </ul>
          </div>
          <div className="consent-box__actions">
            <button type="button" className="btn btn--outline" data-consent="reject">
              Odrzuć wszystkie
            </button>
            <button type="button" className="btn btn--outline" data-consent="save">
              Zapisz ustawienia
            </button>
            <button type="button" className="btn btn--primary" data-consent="accept">
              Akceptuj wszystkie
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}

import { placeholder } from "@/lib/placeholder";
// Page content for /jobs/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function JobsPage() {
  return (
    <>
      <main id="main">
        <section className="band band--hero jobs-hero" data-astro-cid-6lyo3v43="">
          <div className="jobs-hero__cols" data-astro-cid-6lyo3v43="">
            <div className="jobs-hero__art" aria-hidden="true" data-astro-cid-6lyo3v43="">
              <img width="954" height="988" loading="eager" fetchPriority="high" data-astro-cid-6lyo3v43="" alt="" src={placeholder(954, 988, "Tu zdjęcie", "desk-1")} />
            </div>
            <div className="jobs-hero__text" data-astro-cid-6lyo3v43="">
              <h1 className="jobs-hero__title" data-astro-cid-6lyo3v43="">
                {"Chcesz uczyć razem z Wujem? "}
              </h1>
              <p className="jobs-hero__intro" data-astro-cid-6lyo3v43="">
                {"Jeśli lubisz tłumaczyć trudne rzeczy prostymi słowami i nie zawstydzasz, kiedy ktoś czegoś nie rozumie, to dobre miejsce dla ciebie. Aktualne oferty pojawią się poniżej. "}
              </p>
              <p data-astro-cid-6lyo3v43="">
                <a className="btn btn--primary" href="#openings" data-astro-cid-6lyo3v43="">
                  Dowiedz się więcej
                </a>
              </p>
            </div>
          </div>
        </section>
        <section className="openings" id="openings" data-astro-cid-6lyo3v43="" aria-label="Oferty pracy">
          <div id="ashby_embed" data-astro-cid-6lyo3v43="">
            <iframe width="100%" height="480" frameBorder="0" scrolling="no" srcDoc={"<!doctype html><body style=\"margin:0;height:100vh;display:grid;place-items:center;background:#ddd0bf;color:#47414d;font:600 18px system-ui,sans-serif\">Tu lista ofert pracy</body>"} title="Tu lista ofert pracy" />
          </div>
        </section>
      </main>
    </>
  );
}

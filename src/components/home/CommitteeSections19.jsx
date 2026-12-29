import unicefArt from "../../assets/homepage19/unicef_art.webp";
import ecofinArt from "../../assets/homepage19/ecofin_art.webp";
import caiArt from "../../assets/homepage19/cai_art.webp";
import { APPLY_URL } from "./home19Data";

export default function CommitteeSections19() {
  return (
    <>
      {/* 04 UNICEF */}
      <section
        id="committee-unicef"
        className="home19-unicef"
        aria-labelledby="unicef-heading"
      >
        <div className="home19-container home19-unicef__container">
          <div className="home19-band-head home19-band-head--light">
            <h2
              className="home19-band-head__title"
              style={{ color: "var(--h19-cream)" }}
            >
              United Nations Children&rsquo;s Fund
            </h2>
          </div>

          <div className="home19-unicef__grid">
            <div className="home19-unicef__art-wrap">
              <img
                src={unicefArt}
                alt="UNICEF pointillist artwork representing digital safeguards and AI"
                className="home19-unicef__art"
              />
            </div>

            <div className="home19-unicef__content">
              <p
                className="home19-committee__eyebrow"
                style={{ color: "var(--h19-gold-bright)" }}
              >
                UNICEF
              </p>
              <h3
                id="unicef-heading"
                className="home19-committee__title"
                style={{ color: "var(--h19-sky)" }}
              >
                Risk to
                <br />
                resilience
              </h3>
              <p className="home19-committee__desc home19-unicef__desc">
                Reimagining digital spaces through responsible AI, stronger
                safeguards and the protection of children&rsquo;s rights.
              </p>
              <a
                href={APPLY_URL}
                target="_blank"
                rel="noreferrer"
                className="home19-btn home19-btn--gold-bright"
              >
                Apply as a delegate
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 05 UNGA ECOFIN */}
      <section
        id="committee-ecofin"
        className="home19-ecofin"
        aria-labelledby="ecofin-heading"
      >
        <div className="home19-container home19-ecofin__container">
          <div className="home19-band-head home19-band-head--dark">
            <h2
              className="home19-band-head__title"
              style={{ color: "var(--h19-umber)" }}
            >
              UNGA Economic and Financial Committee
            </h2>
          </div>

          <div className="home19-ecofin__grid">
            <div className="home19-ecofin__content">
              <p
                className="home19-committee__eyebrow"
                style={{ color: "var(--h19-umber)" }}
              >
                UNGA ECOFIN
              </p>
              <h3
                id="ecofin-heading"
                className="home19-committee__title"
                style={{ color: "var(--h19-steel)" }}
              >
                The last
                <br />
                drop
              </h3>
              <p className="home19-committee__desc home19-ecofin__desc">
                Rivers are becoming borders and water is becoming power.
                Delegates will negotiate sovereignty, scarcity and the fair
                sharing of a resource no one can do without.
              </p>
              <a
                href={APPLY_URL}
                target="_blank"
                rel="noreferrer"
                className="home19-btn home19-btn--navy"
              >
                Apply as a delegate
              </a>
            </div>

            <div className="home19-ecofin__art-wrap">
              <img
                src={ecofinArt}
                alt="UNGA ECOFIN pointillist artwork of a globe emerging from water"
                className="home19-ecofin__art"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 06 Constituent Assembly of India */}
      <section
        id="committee-cai"
        className="home19-cai"
        aria-labelledby="cai-heading"
      >
        <div className="home19-container">
          <div className="home19-band-head home19-band-head--dark">
            <h2
              className="home19-band-head__title"
              style={{ color: "var(--h19-umber)" }}
            >
              Constituent Assembly of India
            </h2>
          </div>

          <div className="home19-cai__content">
            <h3
              id="cai-heading"
              className="home19-committee__title"
              style={{ color: "var(--h19-navy)" }}
            >
              Who governs
              <br />
              the hills?
            </h3>
            <p className="home19-committee__desc home19-cai__desc">
              The constitutional future of tribal India. Delegates return to the
              debates on the Fifth and Sixth Schedules: autonomy, customary law
              and self-governance.
            </p>
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noreferrer"
              className="home19-btn home19-btn--umber"
            >
              Apply as a delegate
            </a>
          </div>
        </div>

        <div className="home19-cai__art-wrap" aria-hidden="true">
          <img src={caiArt} alt="" className="home19-cai__art" />
        </div>
      </section>
    </>
  );
}

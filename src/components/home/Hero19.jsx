import doveArt from "../../assets/homepage19/dove_art.webp";
import { APPLY_URL } from "./home19Data";

export default function Hero19() {
  return (
    <section className="home19-hero" aria-label="IITGMUN 2027 Hero">
      <div className="home19-container home19-hero__stage">
        <div className="home19-hero__copy">
          <p className="home19-eyebrow home19-hero__eyebrow">
            IIT Guwahati Model United Nations
          </p>
          <h1 className="home19-hero__title">
            The world is
            <br />
            at the negotiating
            <br />
            table once again.
          </h1>
          <p className="home19-hero__desc">
            Three committees, three days of debate and one question for every
            delegate. Join us at IIT Guwahati this February.
          </p>
          <a
            href={APPLY_URL}
            target="_blank"
            rel="noreferrer"
            className="home19-btn home19-btn--hero"
          >
            Apply now
          </a>
        </div>

        <div className="home19-hero__art-wrap" aria-hidden="true">
          <img src={doveArt} alt="" className="home19-hero__art" />
        </div>
      </div>

      <div className="home19-masthead">
        <div className="home19-container">
          <div className="home19-masthead__grid">
            <div className="home19-masthead__left">
              <p className="home19-masthead__label">Model United Nations</p>
              <div className="home19-masthead__wordmark">IITGMUN</div>
            </div>
            <div className="home19-masthead__right">
              <p className="home19-masthead__label">Edition XIX</p>
              <div className="home19-masthead__year">2027</div>
            </div>
          </div>
          <div className="home19-masthead__captions">
            <p className="home19-masthead__caption">
              The Northeast&rsquo;s largest MUN
            </p>
            <p className="home19-masthead__caption">5 &ndash; 7 February</p>
          </div>
        </div>
      </div>
    </section>
  );
}

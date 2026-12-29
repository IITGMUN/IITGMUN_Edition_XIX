import glassImg from "../../assets/homepage19/glass.webp";
import sandPlatesMarkers from "../../assets/homepage19/sand__plates__markers.webp";
import streamStrip from "../../assets/homepage19/stream_strip.webp";
import { APPLICATION_ROLES, APPLY_URL } from "./home19Data";

export default function Applications19() {
  return (
    <section
      className="home19-apps"
      aria-labelledby="applications-heading"
    >
      <div className="home19-container home19-apps__container">
        <div className="home19-apps__left">
          <h2 id="applications-heading" className="home19-apps__heading">
            Applications
            <br />
            open
          </h2>

          <div className="home19-apps__roles">
            {APPLICATION_ROLES.map((role) => (
              <div key={role.title} className="home19-apps__role">
                <h3 className="home19-apps__role-title">{role.title}</h3>
                <p className="home19-apps__role-desc">{role.description}</p>
              </div>
            ))}
          </div>

          <a
            href={APPLY_URL}
            target="_blank"
            rel="noreferrer"
            className="home19-btn home19-btn--gold"
          >
            Apply now
          </a>
        </div>
      </div>

      <div className="home19-hourglass" aria-hidden="true">
        <img
          src={glassImg}
          alt=""
          className="home19-hourglass__layer"
        />
        <div
          className="home19-hourglass__stream"
          style={{ backgroundImage: `url(${streamStrip})` }}
        />
        <img
          src={sandPlatesMarkers}
          alt=""
          className="home19-hourglass__layer"
        />
      </div>
    </section>
  );
}

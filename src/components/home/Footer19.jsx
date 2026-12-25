import { NavLink } from "react-router-dom";
import munLogoFooter from "../../assets/homepage19/Logo___IITGMUN_2.svg";
import alcherLogo from "../../assets/homepage19/Alcheringa.svg";
import {
  ALCHERINGA_URL,
  CONTACT_EMAIL,
  FOOTER_CONTACTS,
  SOCIAL_LINKS,
} from "./home19Data";

export default function Footer19() {
  return (
    <footer className="home19-footer">
      <div className="home19-container">
        <div className="home19-footer__top">
          <div className="home19-footer__logos">
            <NavLink to="/" aria-label="IITGMUN Home">
              <img
                src={munLogoFooter}
                alt="IITG MUN Logo"
                className="home19-footer__logo-mun"
              />
            </NavLink>
            <a
              href={ALCHERINGA_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Alcheringa"
            >
              <img
                src={alcherLogo}
                alt="Alcheringa Logo"
                className="home19-footer__logo-alcher"
              />
            </a>
          </div>

          <div>
            <h3 className="home19-footer__col-title">Contact us</h3>
            <ul className="home19-footer__list">
              {FOOTER_CONTACTS.map((contact) => (
                <li key={contact.name}>
                  <a href={contact.href} className="home19-footer__phone-row">
                    <span>{contact.name}</span>
                    <span>{contact.phone}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="home19-footer__col-title">Write to us</h3>
            <ul className="home19-footer__list">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="home19-footer__col-title">Address</h3>
            <ul className="home19-footer__list">
              <li>Conference Hall</li>
              <li>IIT Guwahati</li>
              <li>Assam 781039</li>
            </ul>
          </div>

          <div>
            <h3 className="home19-footer__col-title">Follow</h3>
            <ul className="home19-footer__list">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.name}>
                  <a href={social.href} target="_blank" rel="noreferrer">
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="home19-footer__bottom">
          <span>IIT Guwahati Model United Nations</span>
          <span>5 &ndash; 7 February 2027, Edition XIX</span>
        </div>
      </div>
    </footer>
  );
}

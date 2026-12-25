import { useState } from "react";
import { NavLink } from "react-router-dom";
import munLogo from "../../assets/homepage19/Logo___IITGMUN.svg";
import alcherLogo from "../../assets/homepage19/Alcheringa.svg";
import { ALCHERINGA_URL, NAV_LINKS } from "./home19Data";

export default function Navbar19() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="home19-header">
      <div className="home19-container home19-header__inner">
        <NavLink to="/" aria-label="IITGMUN Home" onClick={() => setMenuOpen(false)}>
          <img
            src={munLogo}
            alt="IITG MUN Logo"
            className="home19-header__logo-mun"
          />
        </NavLink>

        <nav className="home19-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `home19-nav__link${isActive ? " home19-nav__link--active" : ""}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="home19-header__right">
          <a
            href={ALCHERINGA_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Alcheringa"
          >
            <img
              src={alcherLogo}
              alt="Alcheringa Logo"
              className="home19-header__logo-alcher"
            />
          </a>

          <button
            type="button"
            className="home19-menu-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 6H17M3 10H17M3 14H17" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <nav
        className={`home19-mobile-drawer${menuOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
      >
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `home19-nav__link${isActive ? " home19-nav__link--active" : ""}`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

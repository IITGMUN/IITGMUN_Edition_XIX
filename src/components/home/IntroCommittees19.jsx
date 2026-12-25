import { COMMITTEE_INDEX } from "./home19Data";

export default function IntroCommittees19() {
  const scrollToCommittee = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="home19-intro" aria-label="About IITGMUN and Committees">
      <div className="home19-container">
        <div>
          <p className="home19-quote__lead">
            &ldquo;That the powerful play goes on, and you may contribute a
            verse.&rdquo;
          </p>
          <h2 className="home19-quote__display">
            What verse
            <br />
            shall be yours?
          </h2>
          <p className="home19-quote__author">O Me! O Life!, Walt Whitman</p>
        </div>

        <div className="home19-about">
          <h3 className="home19-about__title">
            The largest MUN
            <br />
            in the Northeast.
          </h3>
          <p className="home19-about__body">
            IITGMUN is a simulation of the United Nations organised by the
            students of IIT Guwahati. Over 18 editions it has brought together
            delegates from across the country to debate the issues that shape
            the world. Every delegate also gets access to Alcheringa 2027,
            Northeast India&rsquo;s largest cultural festival.
          </p>
        </div>

        <div className="home19-index" role="list" aria-label="Committees index">
          {COMMITTEE_INDEX.map((item) => (
            <button
              key={item.id}
              type="button"
              role="listitem"
              className="home19-index__row"
              onClick={() => scrollToCommittee(item.id)}
            >
              <span className="home19-index__label">{item.label}</span>
              <span className="home19-index__title">{item.title}</span>
              <span className="home19-index__sub">{item.subtitle}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

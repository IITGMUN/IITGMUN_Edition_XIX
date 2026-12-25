import { TIMELINE_ITEMS } from "./home19Data";

export default function Timeline19() {
  return (
    <section className="home19-timeline" aria-labelledby="timeline-heading">
      <div className="home19-container">
        <h2 id="timeline-heading" className="home19-timeline__heading">
          Three days
          <br />
          in February
        </h2>

        <div className="home19-timeline__track">
          {TIMELINE_ITEMS.map((item) => (
            <div key={item.title} className="home19-timeline__item">
              <div className="home19-timeline__marker-row">
                <p
                  className={`home19-timeline__coord${
                    item.highlight ? " home19-timeline__coord--gold" : ""
                  }`}
                >
                  {item.coord}
                </p>
                <div
                  className={`home19-reticle${
                    item.highlight ? " home19-reticle--gold" : ""
                  }`}
                  aria-hidden="true"
                />
              </div>
              <h3
                className={`home19-timeline__date${
                  item.highlight ? " home19-timeline__date--gold" : ""
                }`}
              >
                {item.title}
              </h3>
              <p className="home19-timeline__desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

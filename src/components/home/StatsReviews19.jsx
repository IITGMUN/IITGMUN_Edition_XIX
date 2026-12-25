import { PARTNERS, REVIEWS, STATS } from "./home19Data";

export default function StatsReviews19() {
  return (
    <>
      <section className="home19-numbers" aria-labelledby="numbers-heading">
        <div className="home19-container">
          <div className="home19-band-head home19-band-head--dark">
            <h2
              id="numbers-heading"
              className="home19-band-head__title"
              style={{ color: "var(--h19-umber)" }}
            >
              IITGMUN over the years
            </h2>
          </div>

          <div className="home19-numbers__grid">
            {STATS.map((stat) => (
              <div key={stat.value} className="home19-numbers__cell">
                <p className="home19-numbers__value">{stat.value}</p>
                <p className="home19-numbers__label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home19-reviews" aria-labelledby="reviews-heading">
        <div className="home19-container">
          <h2 id="reviews-heading" className="home19-reviews__heading">
            In their words
          </h2>

          <div className="home19-reviews__grid">
            {REVIEWS.map((review) => (
              <article key={review.name} className="home19-review-card">
                <blockquote className="home19-review-card__quote">
                  {review.quote}
                </blockquote>
                <div>
                  <p className="home19-review-card__name">{review.name}</p>
                  <p className="home19-review-card__role">{review.role}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="home19-partners">
            <p className="home19-partners__label">Previous partners</p>
            <div className="home19-partners__list">
              {PARTNERS.map((partner) => (
                <span key={partner} className="home19-partners__item">
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

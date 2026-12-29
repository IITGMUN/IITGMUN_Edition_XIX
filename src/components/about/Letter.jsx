import placeholderAvatar from "../../assets/images/about/placeholder-avatar.webp";

const letterParagraphs = [
  "a timeless quote by Oscar Wilde, is something I have lived by and have truly experienced firsthand during my time at IITGMUN. Just as being authentic is the most vital part of self-growth, we at IITGMUN have always emphasized the importance of staying true to our core beliefs and values, while also showing tolerance and respect for opinions that differ from our own.",
  "IITGMUN is an experience that extends beyond simulating a UN conference; it is a melting pot of ideas, diplomatic alliances, and discussions on geopolitics and foreign policies, all driven by the passion and belief in making the world a better place.",
  "As the Secretary-General, it is my absolute honour to welcome each of you to this journey. I wish for nothing more than three glorious days of hearty debates and meaningful discourse, and above all, the weaving of indelible memories and ever-lasting friendships. This year, our committees shine a spotlight on issues of profound significance, spanning AI and the rights of children, water, borders and power, and the future of tribal India.",
  "I invite you to immerse yourselves wholeheartedly in this experience: think critically, listen deeply, and act with compassion. Together, let us make this conference not just about solutions, but also about connections, growth and the shared dream of a brighter tomorrow.",
];

const Letter = () => {
  return (
    <section className="about19-letter" aria-labelledby="sg-letter-heading">
      <div className="about19-container">
        <h2 id="sg-letter-heading" className="about19-letter__heading">
          A letter from the
          <br />
          Secretary General
        </h2>

        <div className="about19-letter__grid">
          {/* Left: Portrait & Name */}
          <div className="about19-letter__aside">
            <div className="about19-letter__photo-frame">
              <img
                src={placeholderAvatar}
                alt="Secretary General"
                className="about19-letter__photo"
              />
            </div>
            <p className="about19-letter__name">Name to come</p>
            <p className="about19-letter__role">
              Secretary General
              <br />
              IITGMUN Edition XIX
            </p>
          </div>

          {/* Right: Opening Quote & Letter Body */}
          <div>
            <blockquote className="about19-letter__quote">
              &ldquo;Be yourself; everyone else
              <br />
              is already taken&rdquo;,
            </blockquote>

            <div className="about19-letter__paragraphs">
              {letterParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Letter;

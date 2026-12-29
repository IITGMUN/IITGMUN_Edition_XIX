import placeholderAvatar from "../../assets/images/about/placeholder-avatar.png";

const letterParagraphs = [
  "a timeless quote by Oscar Wilde, is something I have lived by and have truly experienced firsthand during my time at IITGMUN. Just as being authentic is the most vital part of self-growth, we at IITGMUN have always emphasized the importance of staying true to our core beliefs and values, while also showing tolerance and respect for opinions that differ from our own.",
  "IITGMUN is an experience that extends beyond simulating a UN conference; it is a melting pot of ideas, diplomatic alliances, and discussions on geopolitics and foreign policies, all driven by the passion and belief in making the world a better place",
  "As the Secretary-General, it is my absolute honour to welcome each of you to this journey. I wish for nothing more than three glorious days of hearty debates and meaningful discourse, and above all, the weaving of indelible memories and ever-lasting friendships. This year, our committees shine a spotlight on issues of profound significance, spanning AI and the rights of children, water, borders and power, and the future of tribal India.",
  "I invite you to immerse yourselves wholeheartedly in this experience: think critically, listen deeply, and act with compassion. Together, let us make this conference not just about solutions, but also about connections, growth and the shared dream of a brighter tomorrow.",
];

const Letter = () => {
  return (
    <section
      className="w-full bg-[#E8E2D5]"
      style={{ padding: "clamp(56px, 7vw, 108px) 0" }}
    >
      <div
        className="w-[86%] md:w-[82%] max-w-[1240px] box-border"
        style={{ marginLeft: "auto", marginRight: "auto" }}
      >
        <h2
          className="text-3xl sm:text-4xl md:text-[48px] font-normal leading-[1.15] tracking-tight text-[#243B55] uppercase"
          style={{ margin: 0, marginBottom: "clamp(32px, 4vw, 56px)" }}
        >
          A LETTER FROM THE
          <br />
          SECRETARY GENERAL
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Left: Portrait & Name */}
          <div className="md:col-span-4">
            <div className="w-full aspect-[3/4] bg-[#A8C2D6] overflow-hidden">
              <img
                src={placeholderAvatar}
                alt="Secretary General"
                className="w-full h-full object-cover block"
              />
            </div>
            <p
              className="font-editorial italic text-xl md:text-2xl text-[#243B55]"
              style={{ margin: 0, marginTop: "16px" }}
            >
              Name to come
            </p>
            <p
              className="text-xs md:text-sm text-[#542712] font-medium leading-snug"
              style={{ margin: 0, marginTop: "6px" }}
            >
              Secretary General
              <br />
              IITGMUN Edition XIX
            </p>
          </div>

          {/* Right: Opening Quote & Letter Body */}
          <div className="md:col-span-8">
            <blockquote
              className="font-editorial italic text-3xl sm:text-4xl md:text-[42px] leading-[1.2] text-[#4F220D]"
              style={{ margin: 0, marginBottom: "28px" }}
            >
              “Be yourself; everyone else
              <br />
              is already taken”,
            </blockquote>

            <div className="flex flex-col gap-5 text-sm md:text-[15px] leading-relaxed text-[#4B5868]">
              {letterParagraphs.map((paragraph, index) => (
                <p key={index} style={{ margin: 0 }}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Letter;
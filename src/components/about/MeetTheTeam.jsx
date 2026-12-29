import placeholderAvatar from "../../assets/images/about/placeholder-avatar.png";

const leadershipTeam = [
  { name: "Name to come", role: "Secretary General", image: placeholderAvatar },
  { name: "Name to come", role: "Director General", image: placeholderAvatar },
  { name: "Name to come", role: "Chief of Staff", image: placeholderAvatar },
];

const directorsTeam = [
  { name: "Name to come", role: "Director of IP", image: placeholderAvatar },
  { name: "Name to come", role: "Director of Delegate Affairs", image: placeholderAvatar },
  { name: "Name to come", role: "Director of EB Affairs", image: placeholderAvatar },
  { name: "Name to come", role: "Director of Administration", image: placeholderAvatar },
  { name: "Name to come", role: "Director of Public Relations & Outreach", image: placeholderAvatar },
  { name: "Name to come", role: "Director of Marketing", image: placeholderAvatar },
  { name: "Name to come", role: "Director of Creative Content", image: placeholderAvatar },
  { name: "Name to come", role: "Director of Design", image: placeholderAvatar },
  { name: "Name to come", role: "Director of WebOps", image: placeholderAvatar },
  { name: "Name to come", role: "Director of Logistics", image: placeholderAvatar },
];

const renderCard = (member, index) => (
  <div key={index} className="flex flex-col">
    <div className="w-full aspect-[4/5] bg-[#ECE6D9] overflow-hidden">
      <img
        src={member.image}
        alt={member.role}
        className="w-full h-full object-cover block"
      />
    </div>
    <p
      className="font-editorial italic text-xl md:text-2xl text-[#243B55]"
      style={{ margin: 0, marginTop: "12px" }}
    >
      {member.name}
    </p>
    <p
      className="text-xs md:text-sm text-[#542712] leading-snug"
      style={{ margin: 0, marginTop: "4px" }}
    >
      {member.role}
    </p>
  </div>
);

const MeetTheTeam = () => {
  return (
    <section
      className="w-full bg-[#A8C2D6]"
      style={{ padding: "clamp(56px, 7vw, 108px) 0" }}
    >
      <div
        className="w-[86%] md:w-[82%] max-w-[1240px] box-border"
        style={{ marginLeft: "auto", marginRight: "auto" }}
      >
        <h2
          className="text-3xl sm:text-4xl md:text-[48px] font-normal tracking-tight text-[#243B55] uppercase"
          style={{ margin: 0, marginBottom: "clamp(32px, 4vw, 56px)" }}
        >
          MEET THE TEAM
        </h2>

        {/* Row 1: Top 3 Secretariat Leaders */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-7 md:gap-9"
          style={{ marginBottom: "clamp(40px, 5vw, 68px)" }}
        >
          {leadershipTeam.map((member, index) => renderCard(member, index))}
        </div>

        {/* Rows 2 & 3: 10 Directors (5 per row on laptop/desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-5 gap-y-9 md:gap-x-6 md:gap-y-11">
          {directorsTeam.map((member, index) => renderCard(member, index))}
        </div>
      </div>
    </section>
  );
};

export default MeetTheTeam;
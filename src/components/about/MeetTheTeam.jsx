import placeholderAvatar from "../../assets/images/about/placeholder-avatar.webp";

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

const renderCard = (member, index, size) => (
  <div key={index} className={`about19-card about19-card--${size}`}>
    <div className="about19-card__photo-frame">
      <img
        src={member.image}
        alt={member.role}
        className="about19-card__photo"
      />
    </div>
    <div className="about19-card__meta">
      <p className="about19-card__name">{member.name}</p>
      <p className="about19-card__role">{member.role}</p>
    </div>
  </div>
);

const MeetTheTeam = () => {
  return (
    <section className="about19-team" aria-labelledby="meet-team-heading">
      <div className="about19-container">
        <h2 id="meet-team-heading" className="about19-team__heading">
          Meet the team
        </h2>

        {/* Row 1: Top 3 Secretariat Leaders */}
        <div className="about19-team__leaders">
          {leadershipTeam.map((member, index) =>
            renderCard(member, index, "large")
          )}
        </div>

        {/* Rows 2 & 3: 10 Directors (5 per row on desktop) */}
        <div className="about19-team__directors">
          {directorsTeam.map((member, index) =>
            renderCard(member, index, "small")
          )}
        </div>
      </div>
    </section>
  );
};

export default MeetTheTeam;

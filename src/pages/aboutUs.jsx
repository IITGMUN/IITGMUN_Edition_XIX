import "../components/home/home19.css";
import "../components/about/about19.css";
import Navbar19 from "../components/home/Navbar19";
import Footer19 from "../components/home/Footer19";
import Letter from "../components/about/Letter";
import MeetTheTeam from "../components/about/MeetTheTeam";

import assemblyArt from "../assets/images/about/assembly.webp";
import doveArt from "../assets/images/about/dove.webp";

const AboutUs = () => {
  return (
    <div className="home19-root about19-root">
      <Navbar19 />

      {/* 01 HERO SECTION */}
      <section className="about19-hero" aria-labelledby="about-hero-heading">
        <div className="about19-container about19-hero__copy">
          <p className="about19-hero__eyebrow">About us</p>
          <h1 id="about-hero-heading" className="about19-hero__title">
            What is a MUN?
          </h1>
        </div>

        <div className="about19-hero__art-wrap">
          <img
            src={assemblyArt}
            alt="UN Assembly Illustration"
            className="about19-hero__art"
          />
        </div>
      </section>

      {/* 02 EDITORIAL INTRO PARAGRAPH */}
      <section className="about19-intro">
        <div className="about19-container">
          <p className="about19-intro__text">
            The MUN, or the Model United Nations, is a simulation of the actual
            UN. The participants pretend to represent a nation, and come
            together to discuss the very same issues being debated upon in the
            UN. This gives a normal person the opportunity to know what it&rsquo;s
            like to stand for something more than himself/herself, and to
            experience the complicated verbal dance that politicians and
            delegates take part in every day.
          </p>
        </div>
      </section>

      {/* 03 ABOUT IITGMUN EDITION XIX */}
      <section className="about19-edition" aria-labelledby="about-edition-heading">
        <div className="about19-container">
          <div className="about19-edition__head">
            <h2 id="about-edition-heading" className="about19-edition__title">
              About IITGMUN Edition XIX
            </h2>
          </div>

          <div className="about19-edition__stage">
            <div className="about19-edition__body">
              <p className="about19-edition__eyebrow">Edition</p>
              <div className="about19-edition__numeral">XIX</div>
              <p className="about19-edition__desc">
                The MUN is a conclave for ideation by the fresh minds of our
                nation, to brainstorm solutions to problems plaguing our world.
                Participants work through the tenuous relationships between
                nations as they deliberate towards a resolution &ndash; and they
                get to look nice in a suit and tie while they do it!
              </p>
            </div>

            <div className="about19-edition__dove-wrap" aria-hidden="true">
              <img
                src={doveArt}
                alt=""
                className="about19-edition__dove"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 04 LETTER, 05 TEAM & 06 FOOTER */}
      <Letter />
      <MeetTheTeam />
      <Footer19 />
    </div>
  );
};

export default AboutUs;

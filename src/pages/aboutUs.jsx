import "../components/home/home19.css";
import Navbar19 from "../components/home/Navbar19";
import Footer19 from "../components/home/Footer19";
import Letter from "../components/about/Letter";
import MeetTheTeam from "../components/about/MeetTheTeam";

import assemblyArt from "../assets/images/about/assembly.png";
import doveArt from "../assets/images/about/dove.png";

const AboutUs = () => {
  return (
    <div className="home19-root w-full min-h-screen bg-[#040B1A] text-[#EAECEF] font-['Inter',sans-serif] overflow-x-hidden relative box-border">
      <Navbar19 />

      {/* 1. HERO SECTION */}
      <section
        className="w-full bg-[#243B55]"
        style={{ paddingTop: "clamp(48px, 6vw, 84px)" }}
      >
        <div
          className="w-[86%] md:w-[82%] max-w-[1240px] box-border"
          style={{ margin: "0 auto" }}
        >
          <p
            className="text-xs md:text-sm text-[#A8C2D6] tracking-wide"
            style={{ margin: "0 0 12px 0" }}
          >
            About us
          </p>
          <h1
            className="text-4xl sm:text-6xl md:text-[72px] font-normal tracking-tight text-[#EAE6DF] leading-none"
            style={{ margin: 0 }}
          >
            WHAT IS A MUN?
          </h1>
        </div>

        <div
          className="w-full"
          style={{ marginTop: "clamp(36px, 5vw, 56px)" }}
        >
          <img
            src={assemblyArt}
            alt="UN Assembly Illustration"
            className="w-full h-auto block object-cover"
          />
        </div>
      </section>

      {/* 2. EDITORIAL INTRO PARAGRAPH */}
      <section
        className="w-full bg-[#E8E2D5]"
        style={{ padding: "clamp(56px, 7vw, 108px) 0" }}
      >
        <div
          className="w-[86%] md:w-[82%] max-w-[1240px] box-border"
          style={{ margin: "0 auto" }}
        >
          <p
            className="max-w-5xl font-editorial italic text-2xl sm:text-3xl md:text-[42px] leading-[1.3] text-[#243B55] font-normal"
            style={{ margin: 0 }}
          >
            The MUN, or the Model United Nations, is a simulation of the actual
            UN. The participants pretend to represent a nation, and come
            together to discuss the very same issues being debated upon in the
            UN. This gives a normal person the opportunity to know what it’s
            like to stand for something more than himself/herself, and to
            experience the complicated verbal dance that politicians and
            delegates take part in every day.
          </p>
        </div>
      </section>

      {/* 3. ABOUT IITGMUN EDITION XIX */}
      <section
        className="w-full bg-[#040B1A]"
        style={{ padding: "clamp(56px, 7vw, 104px) 0" }}
      >
        <div
          className="w-[86%] md:w-[82%] max-w-[1240px] box-border"
          style={{ margin: "0 auto" }}
        >
          <h2
            className="font-editorial italic text-2xl md:text-3xl text-[#EFECE6] font-normal"
            style={{
              margin: 0,
              paddingBottom: "16px",
              borderBottom: "1px solid rgba(91, 104, 130, 0.6)",
            }}
          >
            About IITGMUN Edition XIX
          </h2>

          <div
            className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12"
            style={{ marginTop: "clamp(32px, 4vw, 48px)" }}
          >
            {/* Left Column */}
            <div className="w-full md:w-[45%]">
              <p
                className="text-xs md:text-sm text-[#A7C7E7]"
                style={{ margin: "0 0 4px 0" }}
              >
                Edition
              </p>
              <div
                className="text-7xl sm:text-8xl md:text-[130px] font-normal leading-none tracking-tight text-[#A7C7E7]"
                style={{ marginBottom: "clamp(28px, 4vw, 48px)" }}
              >
                XIX
              </div>
              <p
                className="max-w-md text-sm md:text-base leading-relaxed text-[#C8D0DC] font-normal"
                style={{ margin: 0 }}
              >
                The MUN is a conclave for ideation by the fresh minds of our
                nation, to brainstorm solutions to problems plaguing our world.
                Participants work through the tenuous relationships between
                nations as they deliberate towards a resolution – and they get
                to look nice in a suit and tie while they do it!
              </p>
            </div>

            {/* Right Column: Dove Illustration */}
            <div className="w-full md:w-[55%] flex justify-center md:justify-end">
              <img
                src={doveArt}
                alt="Dove with Olive Branch"
                className="w-full max-w-lg md:max-w-xl h-auto block object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. LETTER, TEAM & FOOTER */}
      <Letter />
      <MeetTheTeam />
      <Footer19 />
    </div>
  );
};

export default AboutUs;
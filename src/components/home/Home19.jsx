import "./home19.css";
import Navbar19 from "./Navbar19";
import Hero19 from "./Hero19";
import IntroCommittees19 from "./IntroCommittees19";
import CommitteeSections19 from "./CommitteeSections19";
import Timeline19 from "./Timeline19";
import StatsReviews19 from "./StatsReviews19";
import Applications19 from "./Applications19";
import Footer19 from "./Footer19";

export default function Home19() {
  return (
    <div className="home19-root">
      <Navbar19 />
      <main>
        <Hero19 />
        <IntroCommittees19 />
        <CommitteeSections19 />
        <Timeline19 />
        <StatsReviews19 />
        <Applications19 />
      </main>
      <Footer19 />
    </div>
  );
}

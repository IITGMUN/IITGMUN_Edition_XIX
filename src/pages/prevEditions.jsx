import { useEffect, useRef, useState } from "react";
import "../components/home/home19.css";
import "../components/PrevEditions/prevEditions19.css";
import Navbar19 from "../components/home/Navbar19";
import Footer19 from "../components/home/Footer19";
import MemoryLaneRibbon from "../components/PrevEditions/MemoryLaneRibbon";

const FALLBACK_NODES = [
  { x: 0.23, y: 0.14 },
  { x: 0.76, y: 0.39 },
  { x: 0.23, y: 0.59 },
  { x: 0.76, y: 0.81 },
];

const EDITIONS = [
  {
    year: "2026",
    edition: "Edition XVIII",
    coord: "x: 18  y: 2026",
    align: "right",
    committees: [
      {
        name: "UNSC",
        title: "Beyond deterrence",
        subtitle:
          "Re-imagining security in an Age of Nuclear Shadows and Intelligent Machines",
        description:
          "The UNSC addresses the world\u2019s most urgent security threats, focusing on rising nuclear risks and the rapid militarization of artificial intelligence. The committee aims to prevent escalation, strengthen global non-proliferation norms, and regulate autonomous military technologies to ensure responsible state behavior and long-term international stability.",
      },
      {
        name: "UNHRC",
        title: "Addressing Human Trafficking & Digital Exploitation",
        description:
          "The committee focuses on preventing human trafficking and technology-enabled exploitation through rights-based legal frameworks and stronger state accountability, while addressing digital threats such as online grooming, sextortion, deepfake abuse, and dark-web trafficking networks. Priorities include regulating recruitment channels and online platforms, strengthening cross-border cooperation, and balancing privacy with lawful surveillance to disrupt trafficking operations. Key issues include ensuring survivor protection and rehabilitation, safeguarding the rights of migrants and refugees, enhancing international monitoring mechanisms, and reinforcing global accountability to combat evolving forms of exploitation.",
      },
      {
        name: "Central Legislative Assembly 1945",
        title: "Decisions that defined a nation",
        subtitle: "Partition of India and integration of princely states",
        description:
          "The Committee of the Indian Assembly 1945 discusses the very important debates before the independence of India and takes up the question of Partition and the integration of the princely states. This covers the widest possible range of political and social groups, including leaders of the Indian National Congress, the All-India Muslim League, representatives of the British administration, rulers and delegates of the Princely States, and voices raised on behalf of religious and regional interests. Delegates will debate constitutional frameworks, communal and territorial issues, and decide upon procedures for unity, division, and accession. The committee, through historic diplomacy and consensus, shall mold the political framework of a post-colonial Indian state.",
      },
    ],
  },
  {
    year: "2025",
    edition: "Edition XVII",
    coord: "x: 17  y: 2025",
    align: "left",
    committees: [
      {
        name: "Lok Sabha",
        title: "The secular dilemma",
        description:
          "The committee will delve into the concept of secularism in India, analyzing its historical evolution and its connection to the partition of India. It will also address related issues such as the Uniform Civil Code and anti-conversion laws. Additionally, the committee will shed light on ongoing debates and issues such as the Places of Worship Act, the Madrasa Act etc.",
      },
      {
        name: "UNGA DISEC",
        title: "Conflict to consensus",
        description:
          "Addressing hybrid threats like cyber warfare and terrorism, and implementing DDR frameworks in post-conflict zones. Along with discussion on issues like regulating private military companies, preventing outer space weaponization, and lastly developing international guidelines for autonomous weapons and emerging military technologies.",
      },
      {
        name: "UNGA ECOFIN",
        title: "Bridging barriers",
        description:
          "While on the topic, the plenary also extends discussion on the topic of redistribution mechanisms, including UBI, CCTs and others as well. Simultaneously, the committee warrants discussion on the emerging poverty crisis, crafting pragmatic solutions for sustainable development.",
      },
    ],
  },
  {
    year: "2024",
    edition: "Edition XVI",
    coord: "x: 16  y: 2024",
    align: "right",
    committees: [
      {
        name: "Lok Sabha",
        title: "Election evolution",
        description:
          "This committee is committed to promoting meaningful discussions and improving accessibility in our democratic process, with the ultimate goal of strengthening the Indian democratic system.",
      },
      {
        name: "LON",
        title: "Harmony haven",
        description:
          "This conference is set to delve into the failures and shortcomings of the League of Nations. This continuous crisis committee will keep the delegates on their toes as they brainstorm ways to ensure the League of Nations comes up with peaceful and beneficial solutions for a wide range of crises!",
      },
      {
        name: "UNHRC",
        title: "Beyond broken borders",
        description:
          "A Call to Action on the Human Cost of War. This committee is dedicated to highlighting the plight experienced by refugees and internally displaced individuals!",
      },
      {
        name: "UNOC",
        title: "Battles below",
        description:
          "This conference is set to delve into the intricate challenges posed by water pollution on a global scale. Alongside this, the discussions will encompass the far-reaching consequences of armed conflicts on marine ecosystems, unraveling the complex relationship between warfare and aquatic life!",
      },
    ],
  },
  {
    year: "2023",
    edition: "Edition XV",
    coord: "x: 15  y: 2023",
    align: "left",
    committees: [
      {
        name: "Lok Sabha",
        title: "Redefining family laws",
        description:
          "Redefining family laws involves a comprehensive review and amendment of legal frameworks governing familial relations, marriage, inheritance, and divorce to reflect evolving societal norms, gender equality, and individual rights!",
      },
      {
        name: "UNGA ECOFIN",
        title: "Canvassing the crisis",
        description:
          "Canvassing the crisis involves actively engaging with affected communities, stakeholders, and authorities to understand the multifaceted aspects of the problem, raise awareness, advocate for solutions, and mobilize resources and support to address the underlying causes and alleviate the impacts of the crisis effectively!",
      },
      {
        name: "UNGA DISEC",
        title: "Deliberating disarmament",
        description:
          "Deliberating disarmament necessitates diplomatic negotiations and international cooperation to reduce weapons proliferation and mitigate armed conflicts. Through strategic discussions and policy-making, stakeholders aim to promote peace and global security by advocating for arms control agreements and disarmament initiatives!",
      },
    ],
  },
];

const EditionContent = ({ item }) => (
  <div className="prev19-edition">
    <div className="prev19-edition__head">
      <h2 className="prev19-edition__year">{item.year}</h2>
      <span className="prev19-edition__label">{item.edition}</span>
      <span className="prev19-edition__mobile-coord">{item.coord}</span>
    </div>

    <div className="prev19-committees">
      {item.committees.map((committee, idx) => (
        <div key={idx} className="prev19-committee">
          <p className="prev19-committee__name">{committee.name}</p>
          <h3 className="prev19-committee__title">{committee.title}</h3>
          {committee.subtitle && (
            <p className="prev19-committee__subtitle">{committee.subtitle}</p>
          )}
          <p className="prev19-committee__desc">{committee.description}</p>
        </div>
      ))}
    </div>
  </div>
);

const MarkerConnector = ({ coord, side, markerRef }) => {
  const isLeftMarker = side === "left";

  return (
    <div
      className={`prev19-marker-wrap prev19-marker-wrap--${
        isLeftMarker ? "left" : "right"
      }`}
    >
      {isLeftMarker && (
        <div ref={markerRef} className="prev19-marker-box">
          <span className="prev19-marker-dot" />
        </div>
      )}

      <div
        className={`prev19-marker-leader prev19-marker-leader--${
          isLeftMarker ? "left" : "right"
        }`}
      >
        <span className="prev19-marker-coord">{coord}</span>
        <div className="prev19-marker-line" />
      </div>

      {!isLeftMarker && (
        <div ref={markerRef} className="prev19-marker-box">
          <span className="prev19-marker-dot" />
        </div>
      )}
    </div>
  );
};

const PrevEditions = () => {
  const timelineWrapRef = useRef(null);
  const markerRefs = useRef([]);
  const sectionRefs = useRef([]);
  const [ribbonNodes, setRibbonNodes] = useState(FALLBACK_NODES);

  const assignMarkerRef = (index) => (el) => {
    markerRefs.current[index] = el;
  };

  const assignSectionRef = (index) => (el) => {
    sectionRefs.current[index] = el;
  };

  useEffect(() => {
    const container = timelineWrapRef.current;
    if (!container) return;

    const syncNodes = () => {
      const cRect = container.getBoundingClientRect();
      if (!cRect.width || !cRect.height) return;

      const measured = EDITIONS.map((_, idx) => {
        const el = markerRefs.current[idx];
        const sec = sectionRefs.current[idx];
        if (!el) return null;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return null;

        const secRect = sec ? sec.getBoundingClientRect() : null;
        return {
          x: Number(
            ((r.left + r.width / 2 - cRect.left) / cRect.width).toFixed(4)
          ),
          y: Number(
            ((r.top + r.height / 2 - cRect.top) / cRect.height).toFixed(4)
          ),
          sectionBottom: secRect
            ? Number(((secRect.bottom - cRect.top) / cRect.height).toFixed(4))
            : undefined,
        };
      });

      if (measured.every(Boolean)) {
        setRibbonNodes((prev) =>
          JSON.stringify(prev) === JSON.stringify(measured) ? prev : measured
        );
      } else {
        setRibbonNodes(FALLBACK_NODES);
      }
    };

    syncNodes();
    const observer = new ResizeObserver(syncNodes);
    observer.observe(container);
    window.addEventListener("resize", syncNodes);
    const fontTimer = setTimeout(syncNodes, 400);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncNodes);
      clearTimeout(fontTimer);
    };
  }, []);

  return (
    <div className="home19-root prev19-root">
      <div ref={timelineWrapRef} className="prev19-canvas-wrap">
        <MemoryLaneRibbon
          className="opacity-35 md:opacity-100"
          nodes={ribbonNodes}
        />

        <div className="relative z-20">
          <Navbar19 />
        </div>

        <header className="prev19-container prev19-hero">
          <h1 className="prev19-hero__title">
            Our previous
            <br />
            editions
          </h1>
          <p className="prev19-hero__subtitle">IITGMUN down the memory lane</p>
        </header>

        <main className="prev19-container prev19-main">
          <div className="prev19-list">
            {EDITIONS.map((item, idx) => (
              <section
                key={item.year}
                ref={assignSectionRef(idx)}
                className={`prev19-row prev19-row--${item.align}`}
              >
                {item.align === "right" ? (
                  <>
                    <MarkerConnector
                      coord={item.coord}
                      markerRef={assignMarkerRef(idx)}
                      side="left"
                    />
                    <EditionContent item={item} />
                  </>
                ) : (
                  <>
                    <EditionContent item={item} />
                    <MarkerConnector
                      coord={item.coord}
                      markerRef={assignMarkerRef(idx)}
                      side="right"
                    />
                  </>
                )}
              </section>
            ))}
          </div>
        </main>
      </div>

      <Footer19 />
    </div>
  );
};

export default PrevEditions;

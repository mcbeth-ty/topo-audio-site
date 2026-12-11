import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import PageContainer from "../components/PageContainer";
import SectionGrid from "../components/SectionGrid";
import SectionTitle from "../components/SectionTitle";
import FadeIn from "../components/FadeIn";
import Footer from "../components/Footer";
import LightboxImage from "../components/LightboxImage";
import NextSectionLink from "../components/NextSectionLink";
import MusicalAffectVisual from "../components/MusicalAffectVisual";
import { musicalAffectSections } from "../data/musicalAffectSections";
import harmonicGenerator from "../assets/project-02/harmonic-generator.png";
import relationalStudy from "../assets/project-02/relational-study.png";
import relationalExplorer from "../assets/project-02/relational-explorer.png";
import pathfinder from "../assets/project-02/pathfinder.png";

const visuals = [
  "Introductory relational map",
  "Description and relationship",
  "From listening to relational structure",
  "Relational paths",
  "Affective Atlas system showcase",
];
const instruments = [
  { src: harmonicGenerator, alt: "Harmonic Sequence Generator with generation controls and audio previews of harmonic sequences" },
  { src: relationalStudy, alt: "Relational Study with four numbered sounds arranged by perceived similarity" },
  { src: relationalExplorer, alt: "Relational Explorer showing a network of sounds with emotional descriptions" },
  { src: pathfinder, alt: "Pathfinder showing a highlighted route between sounds in the relational network" },
];
const navigation = musicalAffectSections.slice(1).map(({ id, title }) => ({ id, label: title, tone: "primary" }));

function AffectCopy({ blocks }) {
  return (
    <div className="body-copy project-copy affect-copy">
      {blocks.map(({ text }) => <FadeIn key={text}><p>{text}</p></FadeIn>)}
    </div>
  );
}

function StudyRows({ blocks }) {
  const studies = [];
  for (const block of blocks) {
    if (block.type === "heading") {
      studies.push({ title: block.text, paragraphs: [] });
    } else {
      studies.at(-1).paragraphs.push(block);
    }
  }

  return (
    <div className="affect-studies">
      {studies.map(({ title, paragraphs: [opening, ...details] }) => (
        <FadeIn className="affect-study" key={title}>
          <div className="body-copy affect-copy">
            <h3>{title}</h3>
            <p>{opening.text}</p>
          </div>
          <div className="body-copy affect-copy">
            {details.map(({ text }) => <p key={text}>{text}</p>)}
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

export default function MusicalAffectPage() {
  return (
    <>
      <Sidebar items={navigation} className="sidebar--project" />
      <main className="project-page musical-affect-page">
        {musicalAffectSections.map((section, index) => {
          const next = musicalAffectSections[index + 1];
          const isHero = index === 0;
          const id = isHero ? "musical-affect" : section.id;
          const hasStudies = section.id === "affect-03";
          return (
            <section id={id} className="project-section" key={id} aria-labelledby={`${id}-title`}>
              <PageContainer>
                <SectionGrid>
                  <FadeIn className="project-heading">
                    <p className="project-eyebrow">{isHero ? "PROJECT 02" : section.number}</p>
                    <div id={`${id}-title`}>
                      <SectionTitle as={isHero ? "h1" : "h2"}>
                        {isHero ? "02 / Relational Structures of Musical Affect" : section.title}
                      </SectionTitle>
                    </div>
                    {(isHero || section.lead) && (
                      <p className="project-lead">
                        {isHero ? "Perceived musical emotion, emotional differentiation, and navigable listening." : section.lead}
                      </p>
                    )}
                  </FadeIn>
                  <div className="project-content">
                    <AffectCopy blocks={hasStudies ? section.blocks.slice(0, 1) : section.blocks} />
                  </div>
                  {hasStudies && (
                    <>
                      <StudyRows blocks={section.blocks.slice(1, -1)} />
                      <div className="project-content"><AffectCopy blocks={section.blocks.slice(-1)} /></div>
                    </>
                  )}
                  {section.statement && <FadeIn className="project-conclusion"><p className="pull-quote">{section.statement}</p></FadeIn>}
                  {visuals[index] && (
                    <div className="project-visual-field affect-visual-field" aria-label={visuals[index]}>
                      {index === 4 ? (
                        <div className="affect-showcase">
                          {instruments.map(({ src, alt }, toolIndex) => (
                            <div key={src}>
                              <LightboxImage src={src} alt={alt} />
                              {toolIndex < instruments.length - 1 && <div className="affect-showcase-connector" aria-hidden="true">↓</div>}
                            </div>
                          ))}
                        </div>
                      ) : <MusicalAffectVisual sectionId={id} />}
                    </div>
                  )}
                  {!next && <div className="project-links">
                    <Link to="/tools">EXPLORE THE TOOLS<span aria-hidden="true"> ↗</span></Link>
                    <Link to="/research">READ THE RESEARCH<span aria-hidden="true"> ↗</span></Link>
                  </div>}
                </SectionGrid>
                {next && <NextSectionLink href={`#${next.id}`} label={next.title} />}
              </PageContainer>
            </section>
          );
        })}
      </main>
      <Footer project />
    </>
  );
}

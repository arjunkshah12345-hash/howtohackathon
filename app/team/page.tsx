import Image from "next/image";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { PageHero, PageShell, SectionHeading, SimpleCardGrid } from "@/components/MarketingBlocks";
import { Reveal } from "@/components/Reveal";
import { supportUrl } from "@/app/site-data";

const teamCards = [
  {
    title: "Directors",
    body: "Volunteer leaders who coordinate design, outreach, and support operations across events.",
  },
  {
    title: "Team leads",
    body: "Smaller working groups focused on sponsor work, organizer comms, and event logistics.",
  },
  {
    title: "Members",
    body: "The wider volunteer base that keeps the support system responsive and useful.",
  },
];

export default function TeamPage() {
  return (
    <PageShell>
      <SiteHeader />

      <PageHero
        eyebrow="Team"
        title={
          <>
            The people who make hackathons happen.
          </>
        }
        lead={
          <>
            A fully volunteer team of students who believe great events deserve great support at zero cost.
          </>
        }
        primary={{ href: supportUrl, label: "Apply to volunteer", external: true }}
        secondary={{ href: "/about", label: "Read the story" }}
        meta="The live site keeps this section intentionally sparse, with Kaushik at the center and a growing volunteer layer around him."
        media={
          <Reveal delay={100} variant="zoom" className="heroVisualStack">
            <div className="profileCard glassPanel">
              <div className="profilePhoto">
                <Image src="/kaushik.png" alt="Kaushik Chandolu" fill sizes="220px" className="frameImage" />
              </div>
              <div className="profileBio">
                <span className="eyebrow">Executive Director</span>
                <h3>Kaushik Chandolu</h3>
                <p>
                  Founded HowToHackathon out of UC Berkeley and has spent the last five years building the
                  support system behind the scenes.
                </p>
              </div>
            </div>
          </Reveal>
        }
      />

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="Structure"
              title="A small core and a volunteer edge."
              lead="The page is cleaner when it explains the structure instead of pretending there is a giant named team."
            />
          </Reveal>
          <Reveal delay={80}>
            <SimpleCardGrid items={teamCards} />
          </Reveal>
        </div>
      </section>

      <section className="sectionBlock">
        <div className="sectionInner splitLayout">
          <Reveal>
            <div className="glassPanel">
              <SectionHeading
                eyebrow="Volunteer"
                title="Want to be on this page next year?"
                lead="The team is always looking for student volunteers who want to help organizers without adding noise."
              />
              <a href={supportUrl} className="buttonPrimary" target="_blank" rel="noreferrer">
                Apply to volunteer
              </a>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="glassPanel">
              <span className="eyebrow">What you get</span>
              <div className="rowList">
                <div className="rowItem">
                  <div className="rowIndex">01</div>
                  <div>
                    <h3>Real event exposure</h3>
                    <p>Work with actual hackathon organizers and learn the support flow end to end.</p>
                  </div>
                </div>
                <div className="rowItem">
                  <div className="rowIndex">02</div>
                  <div>
                    <h3>Useful work</h3>
                    <p>Help with sponsorships, branding, planning, and communications that matter.</p>
                  </div>
                </div>
                <div className="rowItem">
                  <div className="rowIndex">03</div>
                  <div>
                    <h3>Low overhead</h3>
                    <p>The system stays lightweight so students can contribute without a heavy commitment.</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}

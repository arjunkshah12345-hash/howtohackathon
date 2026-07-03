import Image from "next/image";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { PageHero, PageShell, SectionHeading } from "@/components/MarketingBlocks";
import { Reveal } from "@/components/Reveal";
import { supportUrl, timeline, values } from "@/app/site-data";

const valueCards = values.map(([title, body], index) => ({
  index: `${index + 1 < 10 ? "0" : ""}${index + 1}`,
  title,
  body,
}));

export default function AboutPage() {
  return (
    <PageShell>
      <SiteHeader />

      <PageHero
        eyebrow="About"
        title={
          <>
            We exist so student hackathons do not have to struggle.
          </>
        }
        lead={
          <>
            A student-founded non-profit removing the friction between a good idea and a world-class event, at
            zero cost.
          </>
        }
        primary={{ href: supportUrl, label: "Apply for Support", external: true }}
        secondary={{ href: "/impact", label: "See the impact" }}
        meta="The story starts at Berkeley and keeps growing through every event the team helps ship."
        media={
          <Reveal delay={80} variant="zoom" className="heroVisualStack">
            <div className="heroCard heroPortrait">
              <div className="heroBackdrop" />
              <div className="frameBody">
                <div className="overlayCard" style={{ width: "100%", maxWidth: "360px" }}>
                  <span className="tinyBadge">Origin story</span>
                  <h3>One frustrated organizer became the operating system.</h3>
                  <p>
                    A UC Berkeley student needed funding, design, and logistics support. The answer became the
                    non-profit.
                  </p>
                </div>
              </div>
            </div>
            <div className="profileCard glassPanel">
              <div className="profilePhoto">
                <Image src="/kaushik.png" alt="Kaushik Chandolu" fill sizes="220px" className="frameImage" />
              </div>
              <div className="profileBio">
                <span className="eyebrow">Berkeley founded</span>
                <h3>Built by students, for students.</h3>
                <p>
                  The team stays intentionally small, volunteer-led, and practical. The point is to reduce work for
                  organizers, not create more layers.
                </p>
              </div>
            </div>
          </Reveal>
        }
      />

      <section className="sectionBlock">
        <div className="sectionInner splitLayout">
          <Reveal>
            <div className="glassPanel">
              <SectionHeading
                eyebrow="Our story"
                title={
                  <>
                    One event exposed the problem.
                    <br />
                    The team systemized the fix.
                  </>
                }
                lead="What started as a support need turned into a repeatable, free service for organizers who were trying to do too much with too little."
              />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="glassPanel">
              <div className="rowList">
                <div className="rowItem">
                  <div className="rowIndex">2019</div>
                  <div>
                    <h3>Founded at UC Berkeley</h3>
                    <p>The first event revealed how expensive and fragmented hackathon support can be.</p>
                  </div>
                </div>
                <div className="rowItem">
                  <div className="rowIndex">2021</div>
                  <div>
                    <h3>Cross-university reach</h3>
                    <p>The network expanded beyond one campus and started supporting more student communities.</p>
                  </div>
                </div>
                <div className="rowItem">
                  <div className="rowIndex">2024</div>
                  <div>
                    <h3>Scale without fees</h3>
                    <p>$2.7M raised, 25,000+ students reached, and the support still costs organizers nothing.</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="Timeline"
              title="Five years, one mission."
              lead="The work grows because the need keeps showing up in the same shape: organizers need help, and the help should be free."
            />
          </Reveal>
          <Reveal delay={70}>
            <div className="timelineList">
              {timeline.map(([year, body]) => (
                <div className="timelineRow" key={year}>
                  <div className="timelineYear">{year}</div>
                  <div className="timelineBody">{body}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="Values"
              title="The principles do not change when the page gets bigger."
              lead="The team keeps the work grounded in a few simple rules that are easy to repeat and hard to fake."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="valueGrid">
              {valueCards.map((item) => (
                <article className="valueCard" key={item.index}>
                  <span className="valueIndex">{item.index}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}

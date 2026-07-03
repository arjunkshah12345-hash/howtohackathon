import Image from "next/image";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { IllustrateAnimate, Reveal } from "@/components/Reveal";
import { PageHero, PageShell, SectionHeading, StatBand } from "@/components/MarketingBlocks";
import { supportUrl, timeline, values } from "@/app/site-data";

export default function AboutPage() {
  return (
    <PageShell>
      <SiteHeader />

      <PageHero
        eyebrow="About us"
        title="We exist so student hackathons don't have to struggle."
        lead="A student-founded non-profit removing every obstacle between a great idea and a world-class hackathon - at zero cost."
        primary={{ href: supportUrl, label: "Apply for Support", external: true }}
        secondary={{ href: "/impact", label: "Meet the team" }}
        meta="Founded in 2019 at UC Berkeley. Over $2.7 million raised, 100+ events supported, and 25,000+ organizers reached."
        media={
          <IllustrateAnimate delay={80} className="heroVisualStack">
            <div className="heroCard heroPortrait">
              <div className="heroBackdrop" />
              <div className="frameBody">
                <div className="overlayCard" style={{ width: "100%", maxWidth: "360px" }}>
                  <span className="tinyBadge">Our story</span>
                  <h3>It started at UC Berkeley.</h3>
                  <p>
                    In 2019, a UC Berkeley student was trying to run their first hackathon. Sponsorship decks looked
                    amateur. Cold emails went unanswered. The event almost didn't happen.
                  </p>
                </div>
              </div>
            </div>
            <div className="profileCard glassPanel">
              <div className="profilePhoto">
                <Image src="/kaushik.png" alt="Kaushik Chandolu" fill sizes="220px" className="frameImage" />
              </div>
              <div className="profileBio">
                <span className="eyebrow">Berkeley-founded</span>
                <h3>Built by students, for students.</h3>
                <p>
                  That first event became the blueprint for HowToHackathon: free support, practical help, and no
                  hidden fees.
                </p>
              </div>
            </div>
          </IllustrateAnimate>
        }
      />

      <section className="sectionBlock">
        <div className="sectionInner splitLayout">
          <Reveal>
            <div className="glassPanel">
              <SectionHeading
                eyebrow="Our story"
                title="One event exposed the problem."
                lead="What started as a support need turned into a repeatable free service for organizers who were trying to do too much with too little."
              />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="glassPanel">
              <div className="rowList">
                {timeline.map(([year, body]) => (
                  <div className="rowItem" key={year}>
                    <div className="rowIndex">{year}</div>
                    <div>
                      <h3>{year}</h3>
                      <p>{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="What we stand for"
              title="The principles we won't compromise on."
              lead="The team keeps the work grounded in a few rules that are easy to repeat and hard to fake."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="valueGrid">
              {values.map(([title, body], index) => (
                <article className="valueCard" key={title}>
                  <span className="valueIndex">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <StatBand stats={[["$2.7M+", "in sponsorships raised"], ["100+", "hackathons supported"], ["25,000+", "students reached"], ["100%", "free, no exceptions"]]} />
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}

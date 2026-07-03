import Image from "next/image";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { PageHero, PageShell, SectionHeading, StatBand } from "@/components/MarketingBlocks";
import { Reveal } from "@/components/Reveal";
import { hackathons, testimonials } from "@/app/site-data";

export default function ImpactPage() {
  return (
    <PageShell>
      <SiteHeader />

      <PageHero
        eyebrow="Impact"
        title={
          <>
            Every event we have helped thrive.
          </>
        }
        lead={
          <>
            From first-time organizers to established hackathons, the proof lives in the events themselves.
          </>
        }
        primary={{ href: "/sponsor", label: "Become a sponsor" }}
        secondary={{ href: "/contact", label: "Talk to the team" }}
        meta="The page should make the outcomes legible fast: events, numbers, and people who felt the support."
        media={
          <Reveal delay={100} variant="zoom" className="heroVisualStack">
            <div className="heroCard heroLandscape">
              <div className="heroBackdrop" />
              <div className="frameBody">
                <div className="overlayCard">
                  <span className="tinyBadge">Proof</span>
                  <h3>What the support changes.</h3>
                  <p>More sponsors. Better branding. Smoother event day. Less panic for organizers.</p>
                </div>
              </div>
            </div>
            <StatBand
              stats={[
                ["17+", "hackathons highlighted on the site"],
                ["25,000+", "students reached"],
                ["$2.7M+", "raised in sponsorships"],
              ]}
            />
          </Reveal>
        }
      />

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="Showcase"
              title="The events, the logos, the scale."
              lead="Each card below mirrors the live site archive of hackathons helped by the team."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="impactGrid">
              {hackathons.slice(0, 9).map(([title, organizer, body, category, prize, participants, image]) => (
                <article className="impactCard glassPanel" key={title}>
                  <div className="impactThumb">
                    <Image src={image} alt={title} fill sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <div className="impactMeta">
                    {category ? <span className="impactTag">{category}</span> : null}
                    {prize ? <span className="impactTag">{prize}</span> : null}
                    <span className="impactTag">{participants}</span>
                    <span className="impactTag">{organizer}</span>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="Testimonials"
              title="What organizers say after the event."
              lead="Short, specific, and tied to the actual result. That keeps the section readable."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="quoteRail">
              {testimonials.map(([quote, name, role]) => (
                <article className="quoteCard glassPanel" key={`${name}-${role}`}>
                  <p>{quote}</p>
                  <cite>
                    {name}, {role}
                  </cite>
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

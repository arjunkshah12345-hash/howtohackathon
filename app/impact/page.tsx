import Image from "next/image";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { IllustrateAnimate, Reveal } from "@/components/Reveal";
import { PageHero, PageShell, SectionHeading, StatBand } from "@/components/MarketingBlocks";
import { hackathons } from "@/app/site-data";

export default function ImpactPage() {
  return (
    <PageShell>
      <SiteHeader />

      <PageHero
        eyebrow="Our impact"
        title="Every event we've helped thrive."
        lead="From first-time organizers to multi-year hackathons - here's every team we've supported with sponsorships, branding, and planning."
        primary={{ href: "/sponsor", label: "Become a Sponsor" }}
        secondary={{ href: "/contact", label: "Talk to the team" }}
        meta="The page stays focused on outcomes: events, numbers, and people."
        media={
          <IllustrateAnimate delay={100} className="heroVisualStack">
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
            <StatBand stats={[["17", "hackathons"], ["25,000+", "participants"], ["$2.7M+", "in sponsorships"], ["100+", "total events"]]} />
          </IllustrateAnimate>
        }
      />

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="Featured hackathons"
              title="The events, the logos, the scale."
              lead="Each card mirrors the live site archive of hackathons helped by the team."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="impactGrid">
              {hackathons.map(([title, organizer, body, category, prize, participants, image]) => (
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
            <StatBand stats={[["17", "hackathons"], ["25,000+", "participants"], ["$2.7M+", "in sponsorships"], ["100+", "total events"]]} />
          </Reveal>
        </div>
      </section>

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="Your turn"
              title="Want your hackathon on this page next?"
              lead="We help student organizers raise sponsorships, build their brand, and run world-class events - at zero cost."
            />
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}

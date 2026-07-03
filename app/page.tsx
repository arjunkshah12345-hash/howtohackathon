import Image from "next/image";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { IllustrateAnimate, Reveal } from "@/components/Reveal";
import { LogoMarquee, PageHero, PageShell, SectionHeading, SimpleCardGrid, StatBand } from "@/components/MarketingBlocks";
import { sponsorLogos, supportUrl } from "@/app/site-data";

const routeCards = [
  { title: "About", body: "The Berkeley origin story, timeline, and principles.", href: "/about", image: "/kaushik.png", eyebrow: "Story" },
  { title: "Services", body: "Funding, branding, planning, and templates.", href: "/services", image: "/ideatr-sky-bg.png", eyebrow: "Offerings" },
  { title: "Impact", body: "The events and outcomes the team has helped create.", href: "/impact", image: "/logos/impact/springhacks.png", eyebrow: "Proof" },
  { title: "Sponsor", body: "Sponsor tiers, value, and renewal proof.", href: "/sponsor", image: "/logos/desmos.png", eyebrow: "Partners" },
  { title: "Corporate", body: "Corporate hackathons, pricing, and formats.", href: "/corporate", image: "/logos/jetbrains.png", eyebrow: "Business" },
  { title: "Contact", body: "Direct inboxes, form, and socials.", href: "/contact", image: "/ideatr-sky-bg.png", eyebrow: "Reach out" },
];

export default function Home() {
  return (
    <PageShell>
      <SiteHeader />

      <PageHero
        eyebrow="Student hackathon support"
        title="We help student hackathons thrive - at zero cost."
        lead="A student-founded non-profit that has helped hackathons raise over $2.7 million in sponsorships. Free branding, funding, and planning support."
        primary={{ href: supportUrl, label: "Apply for Support", external: true }}
        secondary={{ href: "/sponsor", label: "Become a Sponsor" }}
        meta={<span>Founded at Berkeley. Built for organizers who want a real event, not a messy weekend.</span>}
        media={
          <IllustrateAnimate delay={80} className="heroVisualStack">
            <div className="heroCard heroLandscape">
              <div className="heroBackdrop" />
              <div className="frameBody">
                <div className="overlayCard">
                  <span className="tinyBadge">Free support</span>
                  <h3>Funding, branding, planning, and follow-through.</h3>
                  <p>Route-specific pages below cover the details. The home page stays out of the way.</p>
                </div>
              </div>
            </div>
            <div className="profileCard glassPanel">
              <div className="profilePhoto">
                <Image src="/kaushik.png" alt="Kaushik Chandolu" fill sizes="220px" className="frameImage" />
              </div>
              <div className="profileBio">
                <span className="eyebrow">Executive Director</span>
                <h3>Kaushik Chandolu</h3>
                <p>Founded HowToHackathon out of UC Berkeley and built the volunteer team behind the support system.</p>
                <div className="chipList">
                  <span className="chip">25,000+ students</span>
                  <span className="chip">$2.7M+ raised</span>
                </div>
              </div>
            </div>
          </IllustrateAnimate>
        }
      />

      <Reveal delay={40} variant="soft">
        <LogoMarquee label="Sponsors we've secured for students" logos={sponsorLogos} />
      </Reveal>

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading eyebrow="Pages" title="Go straight to the page you need." lead="The home page stays light. The detail lives on the route that matches the job." />
          </Reveal>
          <Reveal delay={80} variant="lift">
            <SimpleCardGrid items={routeCards} />
          </Reveal>
        </div>
      </section>

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <StatBand stats={[["$2.7M+", "in sponsorships raised"], ["25,000+", "students reached"], ["100+", "hackathons supported"], ["$0", "cost to student organizers"]]} />
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}

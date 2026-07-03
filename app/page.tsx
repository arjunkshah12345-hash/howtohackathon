import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { LogoMarquee, PageHero, PageShell, SectionHeading, SimpleCardGrid, StatBand } from "@/components/MarketingBlocks";
import { Reveal } from "@/components/Reveal";
import { sponsorLogos, supportUrl } from "@/app/site-data";

const routeCards = [
  {
    title: "About",
    body: "Read the Berkeley-founded story, the timeline, and the principles that keep the team free.",
    href: "/about",
    image: "/kaushik.png",
    eyebrow: "Story",
  },
  {
    title: "Services",
    body: "See sponsorship acquisition, branding, event planning, and the resource library in one place.",
    href: "/services",
    image: "/ideatr-sky-bg.png",
    eyebrow: "Offerings",
  },
  {
    title: "Impact",
    body: "Browse the hackathons, outcomes, and testimonials that show what the support actually changes.",
    href: "/impact",
    image: "/logos/impact/springhacks.png",
    eyebrow: "Proof",
  },
  {
    title: "Sponsor",
    body: "Packages, benefits, and reasons companies keep backing student hackathons.",
    href: "/sponsor",
    image: "/logos/desmos.png",
    eyebrow: "Partners",
  },
  {
    title: "Corporate",
    body: "Internal innovation sprints, recruiting events, and customer builds with one team.",
    href: "/corporate",
    image: "/logos/jetbrains.png",
    eyebrow: "Business",
  },
  {
    title: "Contact",
    body: "Reach the right inbox or drop into the contact form if the fit is not obvious.",
    href: "/contact",
    image: "/ideatr-sky-bg.png",
    eyebrow: "Reach out",
  },
];

export default function Home() {
  return (
    <PageShell>
      <SiteHeader />

      <PageHero
        eyebrow="Student hackathon support"
        title={
          <>
            Free support for student hackathons.
          </>
        }
        lead={
          <>
            Free sponsorship, branding, planning, and launch support for student organizers who want a cleaner,
            stronger event.
          </>
        }
        primary={{ href: supportUrl, label: "Apply for support", external: true }}
        secondary={{ href: "/sponsor", label: "Sponsor a hackathon" }}
        meta={
          <span>
            Student-founded at Berkeley. Free forever. Built for the people running the event.
          </span>
        }
        media={
          <Reveal delay={80} variant="zoom" className="heroVisualStack">
            <div className="heroCard heroLandscape">
              <div className="heroBackdrop" />
              <div className="frameBody">
                <div className="overlayCard">
                  <span className="tinyBadge">Support stack</span>
                  <h3>Funding, branding, logistics, and follow-through.</h3>
                  <p>Made to keep organizers moving without turning the page into a wall of text.</p>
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
                <p>
                  Founded HowToHackathon out of UC Berkeley. The volunteer team helps organizers keep energy on the
                  event itself.
                </p>
                <div className="chipList">
                  <span className="chip">25,000+ students</span>
                  <span className="chip">$2.7M+ raised</span>
                </div>
              </div>
            </div>
          </Reveal>
        }
      />

      <Reveal variant="soft">
        <LogoMarquee label="Companies that have supported student hackathons" logos={sponsorLogos} />
      </Reveal>

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="Pages"
              title="Go straight to the page you need."
              lead="Each visitor gets a specific route. That keeps the home page calm and the detail where it belongs."
            />
          </Reveal>
          <Reveal delay={80} variant="lift">
            <SimpleCardGrid items={routeCards} />
          </Reveal>
        </div>
      </section>

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <StatBand
              stats={[
                ["$2.7M+", "sponsorships raised"],
                ["25,000+", "students reached"],
                ["100+", "hackathons supported"],
                ["$0", "cost to student organizers"],
              ]}
            />
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}

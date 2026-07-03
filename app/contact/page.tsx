import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { IllustrateAnimate, Reveal } from "@/components/Reveal";
import { PageHero, PageShell, SectionHeading } from "@/components/MarketingBlocks";

const contactCards = [
  {
    title: "General inquiries",
    email: "humans@howtohackathon.org",
    body: "For anything that doesn't fit neatly elsewhere. We read everything.",
    href: "mailto:humans@howtohackathon.org",
  },
  {
    title: "Student organizers",
    email: "students@howtohackathon.org",
    body: "Applying for support or have questions about our student services.",
    href: "mailto:students@howtohackathon.org",
  },
  {
    title: "Sponsors & partners",
    email: "sponsors@howtohackathon.org",
    body: "Corporate sponsorship, partnership, and co-marketing opportunities.",
    href: "mailto:sponsors@howtohackathon.org",
  },
  {
    title: "Press & media",
    email: "press@howtohackathon.org",
    body: "Interview requests, media kit, and editorial inquiries.",
    href: "mailto:press@howtohackathon.org",
  },
];

export default function ContactPage() {
  return (
    <PageShell>
      <SiteHeader />

      <PageHero
        eyebrow="Get in touch"
        title="We're a team of real people. Say hello."
        lead="Whether you're a student organizer looking for support, a company interested in sponsoring, or just curious about what we do - we'd love to hear from you. We reply to every message."
        primary={{ href: "mailto:humans@howtohackathon.org", label: "Email the team", external: true }}
        secondary={{ href: "#direct-contacts", label: "Direct contacts" }}
        meta="We typically reply within a few hours during weekdays."
        media={
          <IllustrateAnimate delay={100} className="heroVisualStack">
            <div className="glassPanel">
              <span className="tinyBadge">Fast response</span>
              <h3 style={{ fontSize: "24px", lineHeight: 1.1, margin: "12px 0 10px" }}>
                Real inboxes, real people, weekday response time.
              </h3>
              <p className="heroLead" style={{ marginTop: 0 }}>
                The right inbox is usually the fastest path. If not, the direct contacts below cover the rest.
              </p>
            </div>
            <div className="glassPanel">
              <div className="contactGrid">
                <a className="contactCard" href="mailto:humans@howtohackathon.org">
                  <Mail size={18} />
                  <h3>General</h3>
                  <p>humans@howtohackathon.org</p>
                </a>
                <a className="contactCard" href="mailto:sponsors@howtohackathon.org">
                  <Mail size={18} />
                  <h3>Sponsors</h3>
                  <p>sponsors@howtohackathon.org</p>
                </a>
              </div>
            </div>
          </IllustrateAnimate>
        }
      />

      <section className="sectionBlock" id="direct-contacts">
        <div className="sectionInner splitLayout">
          <Reveal>
            <div className="stackedLayout">
              <SectionHeading
                eyebrow="Direct contacts"
                title="Pick the inbox that matches the job."
                lead="The page is designed so a person can leave immediately with the right address and no extra browsing."
              />
              <div className="contactGrid">
                {contactCards.map((card) => (
                  <a className="contactCard glassPanel" href={card.href} key={card.title}>
                    <Mail size={18} />
                    <h3>{card.title}</h3>
                    <p>{card.email}</p>
                    <div className="contactHint">{card.body}</div>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="glassPanel">
              <span className="eyebrow">Follow along</span>
              <div className="rowList">
                <a className="rowItem" href="https://twitter.com/HowToHackathon" target="_blank" rel="noreferrer">
                  <div className="rowIndex">
                    <Twitter size={16} />
                  </div>
                  <div>
                    <h3>X / Twitter</h3>
                    <p>@HowToHackathon</p>
                  </div>
                </a>
                <a className="rowItem" href="https://linkedin.com/company/howtohackathon" target="_blank" rel="noreferrer">
                  <div className="rowIndex">
                    <Linkedin size={16} />
                  </div>
                  <div>
                    <h3>LinkedIn</h3>
                    <p>howtohackathon</p>
                  </div>
                </a>
                <a className="rowItem" href="https://github.com/HowToHackathon" target="_blank" rel="noreferrer">
                  <div className="rowIndex">
                    <Github size={16} />
                  </div>
                  <div>
                    <h3>GitHub</h3>
                    <p>HowToHackathon</p>
                  </div>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}

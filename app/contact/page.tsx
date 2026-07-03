import { Mail, Linkedin, Github } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { PageHero, PageShell, SectionHeading } from "@/components/MarketingBlocks";
import { Reveal } from "@/components/Reveal";

const contactCards = [
  {
    title: "General inquiries",
    email: "humans@howtohackathon.org",
    body: "For anything that does not fit neatly elsewhere. The team reads everything.",
    href: "mailto:humans@howtohackathon.org",
  },
  {
    title: "Student organizers",
    email: "students@howtohackathon.org",
    body: "Apply for support or ask questions about the student services.",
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
    body: "Interview requests, media kit access, and editorial inquiries.",
    href: "mailto:press@howtohackathon.org",
  },
];

export default function ContactPage() {
  return (
    <PageShell>
      <SiteHeader />

      <PageHero
        eyebrow="Contact"
        title={
          <>
            We are a team of real people. Say hello.
          </>
        }
        lead={
          <>
            Whether you are organizing a hackathon, thinking about sponsorship, or just need the right inbox, this is where to start.
          </>
        }
        primary={{ href: "mailto:humans@howtohackathon.org", label: "Email the team", external: true }}
        secondary={{ href: "#contact-form", label: "Open the form" }}
        meta="The live site gives you a form and direct contacts. This page keeps that structure and makes the options easier to scan."
        media={
          <Reveal delay={100} variant="zoom" className="heroVisualStack">
            <div className="glassPanel">
              <span className="tinyBadge">Fast response</span>
              <h3 style={{ fontSize: "24px", lineHeight: 1.1, margin: "12px 0 10px" }}>
                We typically reply within a few hours on weekdays.
              </h3>
              <p className="heroLead" style={{ marginTop: 0 }}>
                The right inbox is usually the fastest path. If not, the form below is still there.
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
          </Reveal>
        }
      />

      <section className="sectionBlock" id="contact-form">
        <div className="sectionInner splitLayout">
          <Reveal>
            <div className="iframeWrap">
              <iframe
                src="https://forms.tleem.org/forms/contact-h2h"
                title="Contact HowToHackathon"
              />
            </div>
          </Reveal>
          <Reveal delay={80}>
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
              <div className="glassPanel">
                <span className="eyebrow">Follow along</span>
                <div className="rowList">
                  <a className="rowItem" href="https://linkedin.com/company/howtohackathon" target="_blank" rel="noreferrer">
                    <div className="rowIndex"><Linkedin size={16} /></div>
                    <div>
                      <h3>LinkedIn</h3>
                      <p>howtohackathon</p>
                    </div>
                  </a>
                  <a className="rowItem" href="https://github.com/HowToHackathon" target="_blank" rel="noreferrer">
                    <div className="rowIndex"><Github size={16} /></div>
                    <div>
                      <h3>GitHub</h3>
                      <p>HowToHackathon</p>
                    </div>
                  </a>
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

import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  LogoMarquee,
  PageHero,
  PageShell,
  SectionHeading,
  StatBand,
} from "@/components/MarketingBlocks";
import { Reveal } from "@/components/Reveal";
import { sponsorBenefits, sponsorLogos, sponsorTiers, supportUrl } from "@/app/site-data";

const faqs = [
  ["Why sponsor a student hackathon?", "Participants show up to build. That is a strong signal for hiring, product adoption, and brand affinity."],
  ["What do sponsors actually get?", "Brand exposure, recruiter access, live product feedback, and the chance to support real student work."],
  ["Can packages be customized?", "Yes. The tiers are a starting point; the team adapts the package to the budget and goals."],
  ["How quickly does support happen?", "The team generally replies within a few hours on weekdays and then moves quickly once matched."],
];

export default function SponsorPage() {
  return (
    <PageShell>
      <SiteHeader />

      <PageHero
        eyebrow="Sponsor"
        title={
          <>
            Reach the engineers of tomorrow, today.
          </>
        }
        lead={
          <>
            Sponsor a student hackathon and put your brand in front of the most motivated builders in the room.
          </>
        }
        primary={{ href: supportUrl, label: "Talk to the team", external: true }}
        secondary={{ href: "#tiers", label: "View tiers" }}
        meta="This page stays focused on sponsor value, package structure, and the proof that makes the decision easier."
        media={
          <Reveal delay={100} variant="zoom" className="heroVisualStack">
            <LogoMarquee label="Companies that have sponsored events" logos={sponsorLogos} />
            <StatBand
              stats={[
                ["$2.7M+", "sponsorships raised"],
                ["400+", "events supported"],
                ["92%", "sponsors renew annually"],
              ]}
            />
          </Reveal>
        }
      />

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="Why sponsor"
              title="The value is built into the audience."
              lead="Hackathon participants are self-selecting. They are there because they want to build, ship, and talk to the people making the tools."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="simpleGrid">
              {sponsorBenefits.map(([, title, body]) => (
                <article className="simpleCard" key={title}>
                  <span className="cardEyebrow">Benefit</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sectionBlock" id="tiers">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="Tiers"
              title="Simple packages with enough room to flex."
              lead="The site presents a few starting points, then makes clear that the team can tailor the fit."
            />
          </Reveal>
          <Reveal delay={70}>
            <div className="tierGrid">
              {sponsorTiers.map(([name, amount, reach, tag, perks]) => (
                <article className="tierCard" key={name}>
                  <span className="impactTag" style={{ marginBottom: "12px", display: "inline-flex" }}>
                    {tag}
                  </span>
                  <h3>{name}</h3>
                  <p style={{ fontSize: "20px", fontWeight: 800, color: "var(--text)" }}>{amount}</p>
                  <p style={{ marginTop: "6px" }}>{reach}</p>
                  <ul className="bulletList">
                    {perks.map((perk) => (
                      <li key={perk}>{perk}</li>
                    ))}
                  </ul>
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
              eyebrow="FAQ"
              title="Answers before the email ping-pong starts."
              lead="The most common questions fit well into four short cards."
            />
          </Reveal>
          <Reveal delay={70}>
            <div className="faqList">
              {faqs.map(([question, answer]) => (
                <details className="faqCard glassPanel" key={question}>
                  <summary>
                    <h3>{question}</h3>
                  </summary>
                  <div className="faqBody">{answer}</div>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}

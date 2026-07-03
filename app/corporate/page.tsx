import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  PageHero,
  PageShell,
  SectionHeading,
} from "@/components/MarketingBlocks";
import { Reveal } from "@/components/Reveal";
import { corporateEvents, corporatePlans, supportUrl } from "@/app/site-data";

const faqs = [
  ["What kinds of events do you run?", "Internal innovation sprints, external developer events, recruiting events, and customer or partner summits."],
  ["Can you help with branding too?", "Yes. The team can support the event story, visuals, and launch materials when needed."],
  ["Is this only for huge companies?", "No. The starting point is small and practical, and the team scales the package to the situation."],
  ["Do you handle the logistics?", "The event planning support includes structure, templates, coordination, and day-of guidance."],
];

export default function CorporatePage() {
  return (
    <PageShell>
      <SiteHeader />

      <PageHero
        eyebrow="Corporate"
        title={
          <>
            World-class hackathons, built for your business.
          </>
        }
        lead={
          <>
            Use the same operating system for internal innovation, external developer engagement, recruiting, and partner events.
          </>
        }
        primary={{ href: supportUrl, label: "Start a conversation", external: true }}
        secondary={{ href: "/services", label: "See the support stack" }}
        meta="The route is organized around event types, package levels, and practical answers."
        media={
          <Reveal delay={100} variant="zoom" className="heroVisualStack">
            <div className="glassPanel">
              <div className="rowList">
                {corporateEvents.map(([_, title, body], index) => (
                  <div className="rowItem" key={title}>
                    <div className="rowIndex">{`${index + 1}`.padStart(2, "0")}</div>
                    <div>
                      <h3>{title}</h3>
                      <p>{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        }
      />

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="Event types"
              title="Four formats, one team."
              lead="Each type solves a different company goal, but the support pattern stays familiar."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="eventGrid">
              {corporateEvents.map(([_, title, body]) => (
                <article className="eventCard glassPanel" key={title}>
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
            <SectionHeading
              eyebrow="Pricing"
              title="Simple tiers for practical teams."
              lead="The pricing page on the live site is straightforward. This keeps the same shape."
            />
          </Reveal>
          <Reveal delay={70}>
            <div className="tierGrid">
              {corporatePlans.map(([name, amount, reach, summary, perks]) => (
                <article className="tierCard glassPanel" key={name}>
                  <span className="cardEyebrow">{reach}</span>
                  <h3>{name}</h3>
                  <p style={{ fontSize: "20px", fontWeight: 800, color: "var(--text)" }}>{amount}</p>
                  <p style={{ marginTop: "6px" }}>{summary}</p>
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
              title="What teams ask before they scope the work."
              lead="Short, business-like answers keep this page easy to scan."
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

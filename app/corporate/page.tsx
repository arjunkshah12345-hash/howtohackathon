import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { IllustrateAnimate, Reveal } from "@/components/Reveal";
import { PageHero, PageShell, SectionHeading } from "@/components/MarketingBlocks";
import { corporateEvents, corporatePlans, supportUrl } from "@/app/site-data";

const faqs = [
  ["How is this different from hiring an event agency?", "This is all we do, and we've refined it across hundreds of events."],
  ["Can you help us source participants if we don't have a community?", "Yes. We tap our existing student network instantly."],
  ["We want to run this globally across multiple offices. Can you support that?", "Yes. The Enterprise tier is built for multi-event and global rollouts."],
  ["How far in advance do we need to engage you?", "The team can scope quickly once you know the format and target date."],
  ["What does white-label mean in the Enterprise tier?", "We can run the event under your brand with little visible HowToHackathon presence."],
  ["Is the student network available for corporate events?", "Yes. That network is a core part of the value."],
];

export default function CorporatePage() {
  return (
    <PageShell>
      <SiteHeader />

      <PageHero
        eyebrow="For companies & organizations"
        title="World-class hackathons, built for your business."
        lead="We bring six years of hackathon expertise, a global participant network, and an end-to-end execution playbook - so your company can run extraordinary innovation events without building the capability in-house."
        primary={{ href: supportUrl, label: "Talk to our team", external: true }}
        secondary={{ href: "#pricing", label: "See Pricing" }}
        meta="Internal innovation sprints, external developer events, recruiting hackathons, and customer or partner summits."
        media={
          <IllustrateAnimate delay={100} className="heroVisualStack">
            <div className="glassPanel">
              <div className="rowList">
                {corporateEvents.map(([_, title, body], index) => (
                  <div className="rowItem" key={title}>
                    <div className="rowIndex">{String(index + 1).padStart(2, "0")}</div>
                    <div>
                      <h3>{title}</h3>
                      <p>{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </IllustrateAnimate>
        }
      />

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="What we run"
              title="Four types of events. One team to run them all."
              lead="Each format solves a different company goal, but the support pattern stays familiar."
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
              eyebrow="Why HowToHackathon"
              title="We've done this hundreds of times."
              lead="We're not a general event agency that happens to offer hackathons. This is all we do."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="statBand">
              <div className="statItem"><strong>100+</strong><span>events run</span></div>
              <div className="statItem"><strong>25,000+</strong><span>participant network</span></div>
              <div className="statItem"><strong>200+</strong><span>vetted sponsors</span></div>
              <div className="statItem"><strong>6 yrs</strong><span>in operation</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sectionBlock" id="pricing">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="Pricing"
              title="Simple, transparent event pricing."
              lead="All plans are per-event. Need an annual retainer or multi-event deal? We'll scope a custom agreement."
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
              eyebrow="Every plan includes"
              title="The foundation is always there."
              lead="Regardless of tier, every corporate hackathon we run is built on the same battle-tested foundation."
            />
          </Reveal>
          <Reveal delay={70}>
            <div className="glassPanel">
              <div className="bulletGrid">
                {[
                  "Dedicated pre-event strategy call",
                  "Challenge & theme development",
                  "Judging rubric & panel guidance",
                  "Participant communication templates",
                  "Run-of-show & contingency planning",
                  "Post-event debrief & impact report",
                  "Unlimited async advisor access",
                  "Access to our full template library",
                ].map((item) => (
                  <div className="bulletPill" key={item}>
                    {item}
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
              eyebrow="Questions"
              title="Answers before you ask."
              lead="More questions? Our team responds within one business day."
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

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="Ready to build something?"
              title="Your next hackathon starts with a conversation."
              lead="Tell us what you're trying to accomplish. We'll tell you exactly how we'd run it, what it would cost, and what to expect - no commitment required."
            />
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}

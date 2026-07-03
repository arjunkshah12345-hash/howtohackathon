import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { IllustrateAnimate, Reveal } from "@/components/Reveal";
import { PageHero, PageShell, SectionHeading } from "@/components/MarketingBlocks";
import { process, services, supportUrl } from "@/app/site-data";

export default function ServicesPage() {
  return (
    <PageShell>
      <SiteHeader />

      <PageHero
        eyebrow="What we offer"
        title="Every tool you need to run a great hackathon."
        lead="Four core services. Zero cost. No catch. We exist to remove the barriers that stop great student hackathons from happening."
        primary={{ href: supportUrl, label: "Apply for Support", external: true }}
        secondary={{ href: "/impact", label: "See our impact" }}
        meta="Sponsorship acquisition, branding, event planning, and a resource library."
        media={
          <IllustrateAnimate delay={90} className="heroVisualStack">
            <div className="glassPanel">
              <div className="rowList">
                {services.map((service, index) => (
                  <div className="rowItem" key={service.title}>
                    <div className="rowIndex">{String(index + 1).padStart(2, "0")}</div>
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.kicker}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="glassPanel">
              <span className="eyebrow">How it works</span>
              <h3 style={{ fontSize: "22px", lineHeight: 1.1, marginBottom: "8px" }}>From application to launch day in weeks.</h3>
              <p className="heroLead" style={{ marginTop: 0 }}>
                We keep the stack simple so organizers can get moving quickly instead of learning a new system first.
              </p>
            </div>
          </IllustrateAnimate>
        }
      />

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="Services"
              title="The detailed version."
              lead="Each service is meant to reduce a different kind of friction: money, visuals, logistics, and process."
            />
          </Reveal>
          <Reveal delay={70}>
            <div className="rowList">
              {services.map((service, index) => (
                <div className="rowItem glassPanel" key={service.title}>
                  <div className="rowIndex">{String(index + 1).padStart(2, "0")}</div>
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.body}</p>
                    <ul className="bulletList">
                      {service.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sectionBlock">
        <div className="sectionInner">
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              title="From application to launch day in weeks."
              lead="Apply, match, build, launch."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="stepGrid">
              {process.map(([step, body], index) => (
                <article className="stepCard glassPanel" key={step}>
                  <span className="valueIndex">{String(index + 1)}</span>
                  <strong>{step}</strong>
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
              eyebrow="Free for every student organizer"
              title="Your next hackathon starts here."
              lead="Apply for support or become a sponsor."
            />
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}

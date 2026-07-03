import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  PageHero,
  PageShell,
  SectionHeading,
  SimpleCardGrid,
} from "@/components/MarketingBlocks";
import { Reveal } from "@/components/Reveal";
import { process, services, supportUrl } from "@/app/site-data";

const resourceCards = [
  {
    title: "Budget templates",
    body: "A simple way to keep sponsor money, prizes, and event spend organized.",
  },
  {
    title: "Pitch decks",
    body: "Sponsor-ready narratives that make the event easier to explain and fund.",
  },
  {
    title: "Website starter kits",
    body: "A clean starting point for the event site so organizers do not start from zero.",
  },
  {
    title: "Impact reports",
    body: "Post-event summaries that make it easier to show value to sponsors and schools.",
  },
];

export default function ServicesPage() {
  return (
    <PageShell>
      <SiteHeader />

      <PageHero
        eyebrow="Services"
        title={
          <>
            Every tool you need to run a great hackathon.
          </>
        }
        lead={
          <>
            Four core services, all free, all built to remove the work that usually slows down student organizers.
          </>
        }
        primary={{ href: supportUrl, label: "Apply for Support", external: true }}
        secondary={{ href: "/about", label: "Read the story" }}
        meta="Sponsorship acquisition, branding, event planning, and a library of templates."
        media={
          <Reveal delay={90} variant="zoom" className="heroVisualStack">
            <div className="glassPanel">
              <div className="rowList">
                {services.map((service, index) => (
                  <div className="rowItem" key={service.title}>
                    <div className="rowIndex">{`${index + 1}`.padStart(2, "0")}</div>
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.kicker}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="glassPanel">
              <span className="eyebrow">Turnaround</span>
              <h3 style={{ fontSize: "22px", lineHeight: 1.1, marginBottom: "8px" }}>From application to launch in weeks.</h3>
              <p className="heroLead" style={{ marginTop: 0 }}>
                Most organizers need momentum quickly. The service stack is designed to get people moving without
                making them learn a new system first.
              </p>
            </div>
          </Reveal>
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
                  <div className="rowIndex">{`${index + 1}`.padStart(2, "0")}</div>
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
              eyebrow="Process"
              title="From intake to event day."
              lead="The steps stay simple: apply, match, build, launch."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="stepGrid">
              {process.map(([step, body], index) => (
                <article className="stepCard glassPanel" key={step}>
                  <span className="valueIndex">{`${index + 1}`.padStart(2, "0")}</span>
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
              eyebrow="Resources"
              title="Templates that shorten the distance between work and launch."
              lead="The site keeps the tools visible so organizers do not need to ask for every document by hand."
            />
          </Reveal>
          <Reveal delay={60}>
            <SimpleCardGrid items={resourceCards} />
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}

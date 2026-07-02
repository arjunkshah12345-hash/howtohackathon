import Image from "next/image";
import {
  ArrowRight,
  BadgeDollarSign,
  Building2,
  CalendarCheck,
  Check,
  ChevronRight,
  Globe2,
  Handshake,
  Mail,
  Megaphone,
  Sparkles,
  Users,
} from "lucide-react";

const stats = [
  { value: "$2.7M+", label: "sponsorships raised" },
  { value: "25K+", label: "students reached" },
  { value: "100+", label: "events supported" },
  { value: "$0", label: "cost to organizers" },
];

const services = [
  {
    kicker: "Funding",
    title: "Sponsorship Acquisition",
    text: "Warm sponsor intros, package design, pricing strategy, outreach templates, negotiation coaching, and follow-up systems that close.",
    icon: BadgeDollarSign,
    color: "var(--orange)",
  },
  {
    kicker: "Identity",
    title: "Branding & Marketing",
    text: "Logo direction, type and color systems, sponsor-ready decks, social templates, email copy, and launch calendars that make student events look funded.",
    icon: Megaphone,
    color: "var(--coral)",
  },
  {
    kicker: "Operations",
    title: "Event Planning Support",
    text: "Run-of-show templates, judging formats, participant comms, logistics checklists, mentor flows, and day-of support from teams who have done it before.",
    icon: CalendarCheck,
    color: "var(--blue)",
  },
  {
    kicker: "Knowledge",
    title: "Resources Library",
    text: "Budget sheets, sponsor prospectuses, contracts, hackathon website starters, rubrics, and post-event impact reports. Free forever.",
    icon: Globe2,
    color: "var(--green)",
  },
];

const hackathons = [
  ["QubitX", "Research + programming", "550 participants", "/logos/impact/qubitx.png"],
  ["EduLearn", "Education-focused build weekend", "503 participants", "/logos/impact/edulearnhack.png"],
  ["Innovate Hacks", "Student-built, student-run", "409 participants", "/logos/impact/innovativehacks.png"],
  ["CyberHacks", "Bay Area STEM careers", "331 participants", "/logos/impact/cyberhacks.png"],
  ["MoonHacks", "Beginner engineering event", "1,649 participants", "/logos/impact/moonhacks.png"],
  ["FinCode Hacks", "Fintech meets builders", "283 participants", "/logos/impact/fincodehacks.png"],
];

const sponsorLogos = [
  ["/logos/desmos.png", "Desmos"],
  ["/logos/onepassword.png", "1Password"],
  ["/logos/echo3d.png", "echo3D"],
  ["/logos/jetbrains.png", "JetBrains"],
  ["/logos/yrifellowship.png", "YRI Fellowship"],
];

const process = [
  ["Apply", "Tell us about your event. Every application gets reviewed quickly."],
  ["Match", "Get paired with an advisor who understands your school and region."],
  ["Build", "Work through sponsorships, branding, logistics, and launch materials."],
  ["Launch", "Run the event with support on-call before, during, and after."],
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#top" aria-label="HowToHackathon home">
          <Image src="/howtohackathon.svg" alt="" width={34} height={34} priority />
          <span>HowToHackathon</span>
        </a>
        <div className="navLinks" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#impact">Impact</a>
          <a href="#sponsors">Sponsors</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="navCta" href="mailto:students@howtohackathon.org">
          Get Support
          <ChevronRight size={16} />
        </a>
      </nav>

      <section id="top" className="hero section">
        <div className="liquidBackplate" />
        <div className="heroCopy">
          <div className="eyebrow">
            <Sparkles size={15} />
            Community of 25,000+ student builders
          </div>
          <h1>We help student hackathons thrive at zero cost.</h1>
          <p>
            A student-founded nonprofit helping organizers raise sponsorships,
            build polished brands, and run world-class events without paying a
            cent.
          </p>
          <div className="heroActions">
            <a className="primaryButton" href="mailto:students@howtohackathon.org">
              Apply for Support
              <ArrowRight size={18} />
            </a>
            <a className="secondaryButton" href="#sponsors">
              Sponsor a Hackathon
            </a>
          </div>
        </div>

        <div className="heroPanel glass">
          <div className="panelHeader">
            <span>Berkeley-founded support engine</span>
            <span className="liveDot">Live</span>
          </div>
          <div className="signalGrid">
            {stats.map((stat) => (
              <div className="signal" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="advisorCard">
            <div>
              <p className="miniLabel">Dedicated advisor</p>
              <h3>From first cold email to closing ceremony.</h3>
            </div>
            <div className="avatarWrap">
              <Image
                src="/kaushik.png"
                alt="Kaushik Chandolu"
                width={76}
                height={76}
                priority
              />
            </div>
          </div>
          <div className="miniChecklist">
            {["Sponsor deck rewrite", "Warm intro pipeline", "Event-day runbook"].map((item) => (
              <span key={item}>
                <Check size={15} />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="sponsorStrip section compact" aria-label="Sponsors secured for students">
        <p>Sponsors secured for student teams</p>
        <div>
          {sponsorLogos.map(([src, alt]) => (
            <span className="logoPill" key={alt}>
              <Image src={src} alt={alt} width={118} height={38} />
            </span>
          ))}
        </div>
      </section>

      <section id="services" className="section split">
        <div className="sectionIntro">
          <span className="eyebrow orange">Free services</span>
          <h2>Every tool you need to run a serious hackathon.</h2>
          <p>
            Four core tracks remove the hard parts: money, identity, operations,
            and repeatable playbooks.
          </p>
        </div>
        <div className="serviceStack">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article className="serviceCard glass" key={service.title}>
                <div className="serviceIndex">{String(index + 1).padStart(2, "0")}</div>
                <div className="serviceIcon" style={{ color: service.color }}>
                  <Icon size={24} />
                </div>
                <div>
                  <p className="miniLabel">{service.kicker}</p>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section process">
        <div className="sectionIntro centered">
          <span className="eyebrow">How it works</span>
          <h2>From application to launch day in weeks.</h2>
        </div>
        <div className="processRail">
          {process.map(([title, text], index) => (
            <article key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="impact" className="section impact">
        <div className="sectionIntro">
          <span className="eyebrow orange">Impact</span>
          <h2>Student events with real sponsors, real scale, real polish.</h2>
          <p>
            From first-time organizers to multi-year teams, HowToHackathon has
            supported 100+ events and helped place millions in sponsorships.
          </p>
        </div>
        <div className="hackathonGrid">
          {hackathons.map(([name, text, count, logo]) => (
            <article className="hackathonCard" key={name}>
              <Image src={logo} alt="" width={54} height={54} />
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
              <span>{count}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="sponsors" className="section sponsorCallout">
        <div className="calloutGlass">
          <div>
            <span className="eyebrow">For companies</span>
            <h2>Reach the engineers of tomorrow, today.</h2>
            <p>
              Sponsor a student hackathon through HowToHackathon and put your
              brand in front of motivated CS, engineering, and design students.
              We handle the logistics, accountability, and reporting.
            </p>
          </div>
          <div className="tierList" aria-label="Sponsorship tiers">
            {["Bronze $500-$1,500", "Silver $1,500-$5,000", "Gold $5,000-$15,000", "Enterprise custom"].map((tier) => (
              <span key={tier}>
                <Handshake size={16} />
                {tier}
              </span>
            ))}
          </div>
          <a className="primaryButton dark" href="mailto:sponsors@howtohackathon.org">
            Talk to Sponsors Team
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="section twoCards">
        <article className="infoCard">
          <Users size={28} />
          <h2>Built by students, for students.</h2>
          <p>
            The volunteer team exists so organizers do not have to struggle
            through funding, branding, and planning alone.
          </p>
        </article>
        <article className="infoCard warm">
          <Building2 size={28} />
          <h2>Corporate hackathons, fully run.</h2>
          <p>
            Internal innovation sprints, developer events, recruiting
            hackathons, and customer summits backed by the same execution
            playbook.
          </p>
        </article>
      </section>

      <footer id="contact" className="footer section">
        <div>
          <span className="eyebrow orange">Get in touch</span>
          <h2>Ready to build something worth remembering?</h2>
          <p>
            Student organizers, sponsors, partners, and press can reach the team
            directly. They reply to every message.
          </p>
        </div>
        <div className="contactGrid">
          <a href="mailto:students@howtohackathon.org">
            <Mail size={18} />
            students@howtohackathon.org
          </a>
          <a href="mailto:sponsors@howtohackathon.org">
            <Mail size={18} />
            sponsors@howtohackathon.org
          </a>
          <a href="mailto:humans@howtohackathon.org">
            <Mail size={18} />
            humans@howtohackathon.org
          </a>
        </div>
      </footer>
    </main>
  );
}

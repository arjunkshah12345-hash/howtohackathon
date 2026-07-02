import Image from "next/image";
import {
  ArrowRight,
  BadgeDollarSign,
  BookOpen,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  FileText,
  Handshake,
  LayoutGrid,
  Mail,
  Megaphone,
  MousePointer2,
  Sparkles,
  Users,
} from "lucide-react";
import ScrollAnimations from "./ScrollAnimations";

const sponsorLogos = [
  ["/logos/desmos.png", "Desmos"],
  ["/logos/onepassword.png", "1Password"],
  ["/logos/echo3d.png", "echo3D"],
  ["/logos/jetbrains.png", "JetBrains"],
  ["/logos/yrifellowship.png", "YRI Fellowship"],
];

const metrics = [
  ["$2.7M+", "in sponsorships raised"],
  ["25,000+", "students reached"],
  ["100+", "hackathons supported"],
  ["$0", "cost to student organizers"],
];

const services = [
  {
    icon: BadgeDollarSign,
    label: "Funding",
    title: "Sponsorship Acquisition",
    body: "We tap a curated network of 200+ corporate sponsors and coach teams on packages, pricing, outreach, negotiation, and follow-up cadences that close.",
    proof: "$2.7M+ raised for student events",
  },
  {
    icon: Megaphone,
    label: "Identity",
    title: "Branding & Marketing",
    body: "From visual identity to social campaigns, the team builds brand systems that make student hackathons look world-class and drive turnout.",
    proof: "3x average participant growth after rebrand",
  },
  {
    icon: CalendarCheck,
    label: "Operations",
    title: "Event Planning Support",
    body: "Logistics, schedules, judging formats, participant experience, venue guidance, run-of-show templates, and day-of support from people who have done it before.",
    proof: "100+ events supported worldwide",
  },
  {
    icon: BookOpen,
    label: "Knowledge",
    title: "Resources Library",
    body: "Budget spreadsheets, sponsor prospectuses, contracts, website starters, judging rubrics, and post-event impact reports ready to use.",
    proof: "50+ templates ready today",
  },
];

const stickyCards = [
  {
    title: "Sponsorships",
    body: "Warm introductions, sponsor packages, pricing strategy, outreach templates, and negotiation coaching.",
    icon: CircleDollarSign,
    className: "cardBlue",
    rotate: "-4deg",
  },
  {
    title: "Branding",
    body: "Logo systems, pitch decks, social assets, participant emails, and launch calendars.",
    icon: LayoutGrid,
    className: "cardYellow",
    rotate: "2deg",
  },
  {
    title: "Planning",
    body: "Run-of-show docs, judging criteria, mentor flows, venue notes, and event-day operations.",
    icon: FileText,
    className: "cardPink",
    rotate: "4deg",
  },
  {
    title: "Resources",
    body: "Battle-tested templates from hundreds of student hackathons, free forever.",
    icon: Sparkles,
    className: "cardGreen",
    rotate: "-3deg",
  },
];

const hackathons = [
  ["QubitX Hacks", "Beginner intro to research and computer programming", "550 participants", "/logos/impact/qubitx.png"],
  ["EduLearn Hacks", "Education-focused hackathon for student developers", "503 participants", "/logos/impact/edulearnhack.png"],
  ["Innovate Hacks", "Student-built, student-run. Build what matters.", "409 participants", "/logos/impact/innovativehacks.png"],
  ["CyberHacks", "Bay Area high schoolers exploring STEM careers", "331 participants", "/logos/impact/cyberhacks.png"],
  ["MoonHacks", "Beginner hackathon teaching education through engineering", "1,649 participants", "/logos/impact/moonhacks.png"],
  ["FinCode Hacks", "Where fintech meets student engineering talent", "283 participants", "/logos/impact/fincodehacks.png"],
];

const testimonials = [
  ["We raised $40k in our first event. Zero experience with outreach - they walked us through every single step.", "Alex Chen", "HackMIT Organizer"],
  ["Our hackathon looked completely world-class. Participants kept commenting on how polished everything was.", "Priya Sharma", "HackUCI Co-founder"],
  ["Went from 50 participants to 400 in one year. Their event planning guidance was the difference-maker.", "Marcus Williams", "HackNC Director"],
];

const process = [
  ["Apply", "Fill out a quick form. Every application is reviewed quickly."],
  ["Match", "Get assigned a dedicated advisor who knows your school and region."],
  ["Build", "Work on sponsorships, branding, logistics, and launch materials together."],
  ["Launch", "Run a world-class event with support on-call throughout."],
];

export default function Home() {
  return (
    <main>
      <ScrollAnimations />
      <nav className="topNav" aria-label="Primary navigation">
        <a href="#top" className="brandMark" aria-label="HowToHackathon home">
          <Image src="/howtohackathon.svg" alt="" width={32} height={32} priority />
          <span>HowToHackathon</span>
        </a>
        <div className="navCenter">
          <a href="#services">Services</a>
          <a href="#impact">Impact</a>
          <a href="#sponsors">Sponsors</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="mailto:students@howtohackathon.org" className="navAction">
          Get Support
          <ChevronRight size={15} />
        </a>
      </nav>

      <section id="top" className="heroSection">
        <div className="ambient ambientOne" />
        <div className="ambient ambientTwo" />
        <div className="heroInner">
          <a className="tinyBadge" href="#impact">
            <Sparkles size={14} />
            Community of 25,000+ students worldwide
            <ArrowRight size={13} />
          </a>
          <h1>We help student hackathons thrive at zero cost.</h1>
          <p className="heroLead">
            A student-founded non-profit that has helped hackathons raise over
            $2.7 million in sponsorships. Free branding, funding, and planning
            support.
          </p>
          <div className="heroActions">
            <a href="mailto:students@howtohackathon.org" className="buttonPrimary">
              Apply for Support
              <ArrowRight size={17} />
            </a>
            <a href="mailto:sponsors@howtohackathon.org" className="buttonGhost">
              Apply for Sponsorship
            </a>
          </div>

          <section className="jasminePreview" aria-label="HowToHackathon support canvas">
            <div className="previewLeft">
              <span className="previewPill">
                <MousePointer2 size={14} />
                Student support canvas
              </span>
              <h2>Berkeley-founded support for teams who want a real event, not a messy weekend.</h2>
              <ul>
                <li>
                  <CheckCircle2 size={17} />
                  Sponsor package design, warm introductions, and follow-up cadences.
                </li>
                <li>
                  <CheckCircle2 size={17} />
                  Full visual identity, sponsor-ready pitch decks, and social templates.
                </li>
                <li>
                  <CheckCircle2 size={17} />
                  Run-of-show, judging, participant communication, and event-day support.
                </li>
              </ul>
              <div className="quoteInput">
                "We raised $40k in our first event. Zero experience with outreach."
              </div>
            </div>
            <div className="previewRight">
              <div className="windowChrome">
                <span />
                <span />
                <span />
              </div>
              <div className="previewHeroBlock">
                <Image src="/howtohackathon.svg" alt="" width={80} height={80} />
                <div>
                  <p>Origin</p>
                  <h3>Berkeley-Founded Success Story</h3>
                </div>
              </div>
              <div className="metricGrid">
                {metrics.map(([value, label]) => (
                  <div key={label}>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>

      <section className="logoStrip" aria-label="Sponsors secured for students">
        <p>Sponsors secured for students</p>
        <div>
          {sponsorLogos.map(([src, alt]) => (
            <span key={alt}>
              <Image src={src} alt={alt} width={126} height={42} />
            </span>
          ))}
        </div>
      </section>

      <section id="services" className="stickySection">
        <div className="sectionHeader centered">
          <span className="tinyBadge">Everything in one canvas</span>
          <h2>Stop juggling five different problems.</h2>
          <p>
            Funding, branding, planning, and resources live in one support system
            for student organizers.
          </p>
        </div>
        <div className="stickyStack">
          {stickyCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <article
                className={`stickyCard ${card.className}`}
                key={card.title}
                style={{ rotate: card.rotate, top: `${112 + index * 12}px` }}
              >
                <Icon size={64} strokeWidth={1.35} />
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="flowSection">
        <div className="sectionHeader centered">
          <span className="tinyBadge">How it flows</span>
          <h2>From application to launch day.</h2>
        </div>
        <div className="flowGrid">
          {process.map(([title, body], index) => (
            <article key={title}>
              <span>{`0${index + 1}`}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bentoSection">
        <div className="sectionHeader centered">
          <span className="tinyBadge">What we offer</span>
          <h2>Every tool you need to run a great hackathon.</h2>
          <p>Four core services. Zero cost. No catch.</p>
        </div>
        <div className="bentoGrid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article className={index === 0 ? "bentoCard large" : "bentoCard"} key={service.title}>
                <Icon size={24} />
                <span>{service.label}</span>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
                <strong>{service.proof}</strong>
              </article>
            );
          })}
        </div>
      </section>

      <section id="impact" className="impactSection">
        <div className="sectionHeader">
          <span className="tinyBadge">Our impact</span>
          <h2>Every event we have helped thrive.</h2>
          <p>
            From first-time organizers to multi-year hackathons, these teams got
            sponsorship, branding, and planning support for free.
          </p>
        </div>
        <div className="hackathonGrid">
          {hackathons.map(([name, body, count, logo]) => (
            <article key={name}>
              <Image src={logo} alt="" width={54} height={54} />
              <div>
                <h3>{name}</h3>
                <p>{body}</p>
              </div>
              <span>{count}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="testimonialSection">
        <div className="sectionHeader centered">
          <span className="tinyBadge">Testimonials</span>
          <h2>Our students' wins speak louder than our claims.</h2>
        </div>
        <div className="testimonialGrid">
          {testimonials.map(([quote, author, role]) => (
            <article key={author}>
              <p>"{quote}"</p>
              <strong>{author}</strong>
              <span>{role}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="sponsors" className="sponsorSection">
        <div className="sponsorPanel">
          <div>
            <span className="tinyBadge">For companies and organizations</span>
            <h2>Reach the engineers of tomorrow, today.</h2>
            <p>
              Sponsor a student hackathon through HowToHackathon and put your
              brand in front of thousands of motivated CS, engineering, and
              design students - at any budget.
            </p>
          </div>
          <div className="tierGrid">
            {["Bronze $500-$1,500", "Silver $1,500-$5,000", "Gold $5,000-$15,000", "Enterprise custom"].map((tier) => (
              <span key={tier}>
                <Handshake size={16} />
                {tier}
              </span>
            ))}
          </div>
          <a className="buttonPrimary dark" href="mailto:sponsors@howtohackathon.org">
            Talk to our team
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <section className="storySection">
        <article>
          <Users size={27} />
          <h2>We exist so student hackathons do not have to struggle.</h2>
          <p>
            It started with one frustrated UC Berkeley organizer trying to run a
            first hackathon. Today, the team has supported 100+ events and built
            a 25,000+ student community.
          </p>
        </article>
        <article>
          <Building2 size={27} />
          <h2>World-class hackathons, built for your business.</h2>
          <p>
            Internal innovation sprints, external developer events, university
            recruiting events, and customer summits backed by six years of
            hackathon execution.
          </p>
        </article>
      </section>

      <footer id="contact" className="footer">
        <div>
          <span className="tinyBadge">Get in touch</span>
          <h2>Ready to build something worth remembering?</h2>
          <p>
            Student organizers, sponsors, press, and partners can reach the team
            directly. Real people read every message.
          </p>
        </div>
        <div className="contactLinks">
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

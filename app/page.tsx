import Image from "next/image";
import {
  ArrowRight,
  BadgeDollarSign,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  Check,
  ChevronRight,
  CircleDollarSign,
  Clock,
  FileText,
  Github,
  GraduationCap,
  Handshake,
  HeartHandshake,
  LayoutGrid,
  Linkedin,
  Mail,
  Megaphone,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { Reveal } from "../components/Reveal";

const supportUrl = "https://forms.tleem.org/forms/howtohackathon-student";
type IconComponent = typeof Users;
type TextListTuple = [string, string, string, string, string[]];

const sponsorLogos = [
  ["/logos/desmos.png", "Desmos"],
  ["/logos/onepassword.png", "1Password"],
  ["/logos/echo3d.png", "echo3D"],
  ["/logos/jetbrains.png", "JetBrains"],
  ["/logos/yrifellowship.png", "YRI Fellowship"],
];

const services = [
  {
    icon: BadgeDollarSign,
    label: "Funding",
    metric: "$2.7M+ raised for student events",
    title: "Sponsorship Acquisition",
    kicker: "We fill your budget.",
    body: "We tap our curated network of 200+ corporate sponsors and coach your team on crafting packages that actually convert. Most hackathons see their first sponsor within 3-4 weeks.",
    bullets: [
      "Warm introductions to our sponsor network",
      "Sponsor package design and pricing strategy",
      "Outreach email templates and negotiation coaching",
      "Follow-up cadences that close deals",
    ],
  },
  {
    icon: Megaphone,
    label: "Identity",
    metric: "3x average participant growth after rebrand",
    title: "Branding & Marketing",
    kicker: "We make you look world-class.",
    body: "From visual identity to social campaigns, our design team builds brand systems that make your event look like it cost tens of thousands and ensures maximum participant turnout.",
    bullets: [
      "Full visual identity: logo, type, color system",
      "Sponsor-ready pitch deck design",
      "Social media templates and content calendar",
      "Email copywriting for participant recruitment",
    ],
  },
  {
    icon: CalendarCheck,
    label: "Operations",
    metric: "100+ events supported worldwide",
    title: "Event Planning Support",
    kicker: "We've done this before.",
    body: "Logistics, scheduling, judging formats, participant experience. We share every template, checklist, and hard-won lesson so you can focus on building community.",
    bullets: [
      "Day-of logistics and run-of-show templates",
      "Judging criteria and panel coordination",
      "Participant communication playbooks",
      "Venue and catering vendor recommendations",
    ],
  },
  {
    icon: BookOpen,
    label: "Knowledge",
    metric: "50+ templates ready to use today",
    title: "Resources Library",
    kicker: "Every doc you'll ever need.",
    body: "Access our ever-growing library of templates, guides, and playbooks built from hundreds of hackathons. From budget spreadsheets to judging rubrics, it's all free forever.",
    bullets: [
      "Budget and expense tracking templates",
      "Sponsor prospectus and contract templates",
      "Hackathon website starter kits",
      "Post-event impact report templates",
    ],
  },
];

const timeline = [
  ["2019", "Founded at UC Berkeley by a single student organizer with a vision."],
  ["2021", "Crossed $500K in total sponsorships secured. First cross-university partnerships."],
  ["2022", "Recognized as a 501(c)(3) non-profit. Team expanded to 12 volunteers."],
  ["2023", "Surpassed 10,000 students reached. Supported 40+ hackathons nationwide."],
  ["2024", "$2.7M raised. 25,000+ students. The largest student hackathon agency in the world."],
];

const values = [
  ["Radically free.", "We believe financial barriers should never stop a great hackathon. Every service, every resource, every hour we spend is free."],
  ["Student-first.", "We are students, built by students, for students. Every decision is filtered through one question: does this help the organizer?"],
  ["Relentlessly helpful.", "We don't hand you a PDF and disappear. We walk alongside your team through every email, every pitch, every event-day crisis."],
  ["Proof over promise.", "$2.7M raised is the sum of hundreds of individual wins we helped create, one hackathon at a time."],
];

const process = [
  ["Apply", "Fill out a quick form. We review every application within 48 hours."],
  ["Match", "We assign a dedicated advisor who knows your school and region."],
  ["Build", "We start working on sponsorships, branding, and logistics together."],
  ["Launch", "You run a world-class event. We stay on-call throughout."],
];

const hackathons = [
  ["QubitX Hacks", "YCW", "Beginner intro to research and computer programming", "Education / Research", "$540,870 prizes", "550 participants", "/logos/impact/qubitx.png"],
  ["EduLearn Hacks", "EduLearn", "Education-focused hackathon for student developers", "Education / EdTech", "$500,490 prizes", "503 participants", "/logos/impact/edulearnhack.png"],
  ["Innovate Hacks", "Innovate", "Student-built, student-run. Build what matters.", "General / Innovation", "$305,079 prizes", "409 participants", "/logos/impact/innovativehacks.png"],
  ["YCW Hacks", "YCW", "Powered by YCW to inspire the next generation", "General / Beginner", "", "260 participants", "/logos/impact/harvesthacks.png"],
  ["Ingenium STEM", "Ingenium", "STEM-focused hackathon bridging science and engineering", "STEM / Science", "", "194 participants", "/logos/impact/ingeniumstem.png"],
  ["CyberHacks", "CyberAdvocate", "Bay Area high schoolers introducing students to STEM careers", "Cybersecurity / STEM", "", "331 participants", "/logos/impact/cyberhacks.png"],
  ["SpringHacks 2024", "SpringHacks", "Spring 2024 edition: seasonal student innovation sprint", "General / Spring", "", "2,090 participants", "/logos/impact/springhacks.png"],
  ["SummerHacks 2024", "SummerHacks", "Summer 2024 edition: build all season long", "General / Summer", "", "1,194 participants", "/logos/impact/summerhacks.png"],
  ["MoonHacks", "Moon Corp", "A beginner hackathon teaching education through engineering", "Education / Beginner", "", "1,649 participants", "/logos/impact/moonhacks.png"],
  ["TT Hacks", "TT Hacks", "Student-run hackathon building real-world solutions", "General / Innovation", "", "477 participants", "/logos/impact/techhacks.png"],
  ["EL Summer", "EduLearn", "Summer edition of the EduLearn hackathon series", "Education / Summer", "", "918 participants", "/logos/impact/edulearnhackv2.png"],
  ["InnovateDHS", "Innovate DHS", "High school division: innovate at every level", "High School / Innovation", "", "1,191 participants", "/logos/impact/innovate-hacks.png"],
  ["DiverseHacks", "DiverseHacks", "Celebrating diversity and inclusion in tech", "Diversity / Inclusion", "", "202 participants", "/logos/impact/diversehacks.png"],
  ["FinCode Hacks", "FinCode", "Where fintech meets student engineering talent", "FinTech / Finance", "", "283 participants", "/logos/impact/fincodehacks.png"],
  ["Valentine Hacks", "Valentine Hacks", "Build with love: themed around connection and community", "Community / Social Good", "", "487 participants", "/logos/impact/valentinehacks.png"],
  ["HG Hackathon", "HG", "Student-built hackathon with a focus on growth", "General / Growth", "", "131 participants", "/logos/impact/hg.png"],
  ["AMIC Hackathon", "AMIC", "Advancing innovation at the intersection of tech and community", "Community / Tech", "", "322 participants", "/logos/impact/amic.png"],
];

const testimonials = [
  ["We raised $40k in our first event. Zero experience with outreach - they walked us through every single step.", "Alex Chen", "HackMIT Organizer"],
  ["Our hackathon looked completely world-class. Participants kept commenting on how polished everything was.", "Priya Sharma", "HackUCI Co-founder"],
  ["Went from 50 participants to 400 in one year. Their event planning guidance was the difference-maker.", "Marcus Williams", "HackNC Director"],
  ["They connected us with 12 sponsors we'd never have found ourselves. The packages they helped us build were genuinely impressive.", "Sarah Kim", "HackDuke Organizer"],
  ["First-time organizers, completely overwhelmed. They held our hand through it and we pulled off a 300-person event.", "Jordan Park", "HackTech Lead"],
  ["Actually free. We were skeptical. The support was better than paid consultants I've worked with professionally.", "Divya Nair", "HackPurdue Founder"],
  ["Our sponsor deck conversion rate tripled after their rewrite. We landed companies we only dreamed of.", "Tyler Reed", "HackBrown Lead"],
  ["What an incredible team. They genuinely care about student success and it shows in every interaction.", "Mei Zhang", "HackGT Co-lead"],
  ["We raised more in 6 weeks than in the entire previous year. The network they have access to is extraordinary.", "Carlos Mendez", "HackUtah Director"],
];

const sponsorBenefits: Array<[IconComponent, string, string]> = [
  [Users, "Top-tier recruiting pipeline", "Hackathon participants are self-selecting. They show up on a weekend to build things, which is exactly the candidate signal companies want."],
  [Network, "Brand awareness at scale", "Your logo, products, and name reach thousands of students across multiple events, building early affinity with tomorrow's engineers."],
  [Target, "Live product feedback", "Students build with your APIs, tools, and platforms during the event. You get real-world usage, feedback, and adoption."],
  [ShieldCheck, "Guaranteed impact, zero risk", "We manage logistics, accountability, and reporting. You sponsor and get results while we handle everything in between."],
];

const sponsorTiers: TextListTuple[] = [
  ["Bronze", "$500-$1,500", "50-200 students", "Entry-level", ["Logo on event website", "Social media shoutout", "Access to participant resumes", "Branded swag in event kit"]],
  ["Silver", "$1,500-$5,000", "200-600 students", "Most common", ["Everything in Bronze", "Branded challenge / prize track", "Booth or virtual presence", "Speaking slot: 5 min", "Direct resume access portal"]],
  ["Gold", "$5,000-$15,000", "500-2,000 students", "Best ROI", ["Everything in Silver", "Title / presenting sponsorship", "Keynote speaking slot: 15 min", "Dedicated recruiting session", "Judging panel seat", "Co-branded promotional content"]],
  ["Enterprise", "Custom", "Unlimited reach", "Let's talk", ["Fully tailored package", "Multi-event sponsorship deals", "API / product integration opportunities", "Exclusive category sponsorship", "Strategic partnership agreement"]],
];

const corporateEvents: Array<[IconComponent, string, string]> = [
  [Rocket, "Internal Innovation Sprints", "Mobilize engineering, product, and design teams around a shared challenge. Build culture, surface hidden talent, and ship ideas that go somewhere."],
  [LayoutGrid, "External Developer Events", "Invite API users, developer communities, or customers to build on your platform. Drive adoption, content, and ecosystem relationships."],
  [GraduationCap, "University Recruiting Events", "Tap relationships with 100+ campus organizations to run recruiting hackathons that attract top student talent directly into your pipeline."],
  [BriefcaseBusiness, "Customer & Partner Summits", "Transform a standard conference into a hands-on build event. Customers leave with prototypes, relationships, and real excitement."],
];

const corporatePlans: TextListTuple[] = [
  ["Starter", "$2,500", "Up to 50 participants", "Perfect for first-time corporate hackathons or small internal innovation sprints.", ["Event concept and theme development", "Judging criteria and scoring framework", "Participant communication templates", "Run-of-show and logistics playbook", "Post-event impact summary"]],
  ["Growth", "$7,500", "Up to 200 participants", "Full-service planning with branding and a dedicated advisor.", ["Everything in Starter", "Full visual identity and branded assets", "Sponsor network introductions", "Dedicated HowToHackathon advisor", "Speaker and mentor sourcing", "Real-time day-of support"]],
  ["Enterprise", "Custom", "Unlimited scale", "Multi-event programs, global rollouts, and white-glove execution.", ["Everything in Growth", "Multi-event and annual retainer", "White-label event branding", "Global participant network access", "Executive keynote sourcing", "Custom reporting and analytics"]],
];

const faqs = [
  "How is this different from hiring an event agency?",
  "Can you help us source participants if we don't have a community?",
  "Can we support multiple events or global offices?",
  "How far in advance do we need to engage you?",
  "How does sponsor money get to students?",
  "Do you handle the organizer logistics?",
];

export default function Home() {
  return (
    <main>
      <nav className="topNav" aria-label="Primary navigation">
        <a href="#top" className="brandMark" aria-label="HowToHackathon home">
          <Image src="/howtohackathon.svg" alt="" width={32} height={32} priority />
          <span>HowToHackathon</span>
        </a>
        <div className="navCenter">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#impact">Impact</a>
          <a href="#team">Team</a>
          <a href="#sponsor">Sponsor</a>
          <a href="#contact">Contact</a>
        </div>
        <a href={supportUrl} className="navAction">
          Get Support
          <ChevronRight size={15} />
        </a>
      </nav>

      <section id="top" className="heroSection">
        <div className="heroMesh" />
        <div className="ambient ambientOne" />
        <div className="ambient ambientTwo" />
        <div className="heroInner">
          <a className="communityPill" href="#impact">
            <span className="avatarStack" aria-hidden="true">
              <span />
              <span />
              <span />
              <b>+</b>
            </span>
            Community of 25,000+ students worldwide
          </a>
          <h1>We help student hackathons thrive at zero cost.</h1>
          <p className="heroLead">
            A student-founded 501(c)(3) non-profit helping organizers raise over $2.7 million in sponsorships with free branding, funding, planning, and launch support.
          </p>
          <div className="heroActions">
            <a href={supportUrl} className="buttonPrimary">
              Apply for Support
              <ArrowRight size={17} />
            </a>
            <a href="#sponsor" className="buttonGhost">
              Apply for Sponsorship
            </a>
          </div>
        </div>
      </section>

      <section className="logoStrip" aria-label="Sponsors secured for students">
        <p>Sponsors secured for students</p>
        <div className="logoMarquee">
          {[...sponsorLogos, ...sponsorLogos].map(([src, alt], index) => (
            <span key={`${alt}-${index}`}>
              <Image src={src} alt={alt} width={126} height={42} />
            </span>
          ))}
        </div>
      </section>

      <Reveal>
      <section id="about" className="aboutSection">
        <div className="sectionHeader">
          <span className="tinyBadge">About us</span>
          <h2>We exist so student hackathons do not have to struggle.</h2>
          <p>
            It started in 2019 with one frustrated UC Berkeley organizer. Cold emails went unanswered, sponsorship decks looked amateur, and the event almost did not happen. That experience became the blueprint for HowToHackathon.
          </p>
        </div>
        <div className="aboutStory">
          <article className="originCard">
            <span>Our story</span>
            <h3>What if every student organizer had a team that already figured this out?</h3>
            <p>
              Today, HowToHackathon has supported over 100 events, helped raise more than $2.7 million for student hackathons, and built a 25,000+ organizer community. It is still completely free.
            </p>
          </article>
          <div className="timelineList">
            {timeline.map(([year, body]) => (
              <article key={year}>
                <strong>{year}</strong>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal delay={80}>
      <section className="whySection">
        <div className="sectionHeader centered">
          <span className="tinyBadge">Why us</span>
          <h2>We have done this before, and we do it better than anyone.</h2>
        </div>
        <div className="proofGrid">
          {[
            ["Community", "25,000+", "Students worldwide building a network of tech innovators."],
            ["Impact", "$2.7M+", "In sponsorships secured for student-run events."],
            ["Scale", "100+", "Hackathons supported with branding, funding, and operations."],
            ["Our promise", "$0", "Thanks to generous donors, every service we offer is free. No catch."],
          ].map(([label, value, body]) => (
            <article key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <div className="valuesGrid">
          {values.map(([title, body], index) => (
            <article key={title}>
              <span>{`0${index + 1}`}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
      </Reveal>

      <Reveal delay={60}>
      <section id="services" className="bentoSection">
        <div className="sectionHeader centered">
          <span className="tinyBadge">What we offer</span>
          <h2>Every tool you need to run a great hackathon.</h2>
          <p>Four core services. Zero cost. No catch. We remove the barriers that stop great student hackathons from happening.</p>
        </div>
        <div className="serviceGrid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article className={index === 0 ? "serviceCard featured" : "serviceCard"} key={service.title}>
                <div className="serviceTop">
                  <Icon size={24} />
                  <span>{`0${index + 1}`}</span>
                </div>
                <strong>{service.label}</strong>
                <small>{service.metric}</small>
                <h3>{service.title}</h3>
                <h4>{service.kicker}</h4>
                <p>{service.body}</p>
                <ul>
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>
                      <Check size={15} />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
      </Reveal>

      <Reveal delay={80}>
      <section className="flowSection">
        <div className="sectionHeader centered">
          <span className="tinyBadge">How it works</span>
          <h2>From application to launch day in weeks.</h2>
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
      </Reveal>

      <Reveal delay={60}>
      <section id="impact" className="impactSection">
        <div className="sectionHeader">
          <span className="tinyBadge">Our impact</span>
          <h2>Every event we have helped thrive.</h2>
          <p>
            From first-time organizers to multi-year hackathons, these teams got sponsorship package design, brand identity, and end-to-end event planning support, all free.
          </p>
          <div className="impactStats">
            <span>17 hackathons</span>
            <span>25,000+ participants</span>
            <span>$2.7M+ in sponsorships</span>
            <span>100+ total events</span>
          </div>
        </div>
        <div className="impactMarqueeStack">
          <div className="impactMarqueeRow">
            <div className="impactMarqueeTrack impactMarqueeTrackLeft">
              {[...hackathons, ...hackathons].map(([name, org, body, tags, prize, count, logo], index) => (
                <article className="hackathonWidget" key={`${name}-top-${index}`}>
                  <div className="hackathonWidgetTop">
                    <Image src={logo} alt="" width={48} height={48} loading="eager" />
                    <div>
                      <h3>{name}</h3>
                      <small>{org}</small>
                    </div>
                  </div>
                  <p>{body}</p>
                  <em>{tags}</em>
                  <div className="hackathonWidgetMeta">
                    {prize ? <span>{prize}</span> : null}
                    <span>{count}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="impactMarqueeRow">
            <div className="impactMarqueeTrack impactMarqueeTrackRight">
              {[...hackathons, ...hackathons].map(([name, org, body, tags, prize, count, logo], index) => (
                <article className="hackathonWidget" key={`${name}-bottom-${index}`}>
                  <div className="hackathonWidgetTop">
                    <Image src={logo} alt="" width={48} height={48} loading="eager" />
                    <div>
                      <h3>{name}</h3>
                      <small>{org}</small>
                    </div>
                  </div>
                  <p>{body}</p>
                  <em>{tags}</em>
                  <div className="hackathonWidgetMeta">
                    {prize ? <span>{prize}</span> : null}
                    <span>{count}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal delay={70}>
      <section className="testimonialSection">
        <div className="sectionHeader centered">
          <span className="tinyBadge">Testimonials</span>
          <h2>Our students' wins speak louder than our claims.</h2>
        </div>
        <div className="testimonialRail">
          {[...testimonials, ...testimonials].map(([quote, author, role], index) => (
            <article key={`${author}-${index}`}>
              <p>"{quote}"</p>
              <strong>{author}</strong>
              <span>{role}</span>
            </article>
          ))}
        </div>
      </section>
      </Reveal>

      <Reveal delay={80}>
      <section id="sponsor" className="sponsorSection">
        <div className="sectionHeader centered">
          <span className="tinyBadge">For companies and organizations</span>
          <h2>Reach the engineers of tomorrow, today.</h2>
          <p>
            Sponsor a student hackathon through HowToHackathon and put your brand in front of thousands of motivated CS, engineering, and design students at any budget.
          </p>
        </div>
        <div className="sponsorBenefitGrid">
          {sponsorBenefits.map(([Icon, title, body]) => (
            <article key={title}>
              <Icon size={22} />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <div className="tierGridExpanded">
          {sponsorTiers.map(([name, price, reach, label, perks]) => (
            <article key={name} className={name === "Gold" ? "tierCard hot" : "tierCard"}>
              <span>{label}</span>
              <h3>{name}</h3>
              <strong>{price}</strong>
              <small>{reach}</small>
              <ul>
                {(perks as string[]).map((perk) => (
                  <li key={perk}>
                    <Check size={14} />
                    {perk}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      </Reveal>

      <Reveal delay={60}>
      <section id="corporate" className="corporateSection">
        <div className="sectionHeader">
          <span className="tinyBadge">Corporate hackathons</span>
          <h2>World-class hackathons, built for your business.</h2>
          <p>
            Six years of hackathon expertise, a global participant network, and an end-to-end execution playbook for companies that want extraordinary innovation events without building the capability in-house.
          </p>
        </div>
        <div className="corporateGrid">
          {corporateEvents.map(([Icon, title, body]) => (
            <article key={title}>
              <Icon size={24} />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <div className="pricingGrid">
          {corporatePlans.map(([name, price, scale, body, items]) => (
            <article key={name}>
              <span>{scale}</span>
              <h3>{name}</h3>
              <strong>{price}</strong>
              <p>{body}</p>
              <ul>
                {(items as string[]).map((item) => (
                  <li key={item}>
                    <Check size={14} />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="pricingNote">All prices are USD. Non-profits and educational institutions receive a 30% discount.</p>
      </section>
      </Reveal>

      <Reveal delay={70}>
      <section id="team" className="teamSection">
        <div className="teamCard">
          <div>
            <span className="tinyBadge">The team</span>
            <h2>The people who make hackathons happen.</h2>
            <p>
              A fully volunteer team of students who believe great events deserve great support. Executive Director Kaushik Chandolu founded HowToHackathon out of UC Berkeley and has spent the last five years building infrastructure that lets organizers focus on their communities.
            </p>
            <a href={supportUrl} className="buttonGhost">Apply to volunteer</a>
          </div>
          <Image src="/kaushik.png" alt="Kaushik Chandolu" width={360} height={360} loading="eager" />
        </div>
      </section>
      </Reveal>

      <Reveal delay={60}>
      <section className="faqSection">
        <div className="sectionHeader">
          <span className="tinyBadge">Questions</span>
          <h2>Answers before you ask.</h2>
          <p>More questions? Our team responds within one business day.</p>
        </div>
        <div className="faqList">
          {faqs.map((faq) => (
            <article key={faq}>
              <span>{faq}</span>
              <ChevronRight size={16} />
            </article>
          ))}
        </div>
      </section>
      </Reveal>

      <Reveal delay={80}>
      <footer id="contact" className="footer">
        <div className="footerCta">
          <span className="tinyBadge">Free for every student organizer</span>
          <h2>Your next hackathon starts here.</h2>
          <p>Student organizers, sponsors, press, and partners can reach the team directly. Real people read every message, usually within a few hours on weekdays.</p>
          <div className="heroActions">
            <a href={supportUrl} className="buttonPrimary">
              Apply for Support
              <ArrowRight size={17} />
            </a>
            <a href="#impact" className="buttonGhost">See our impact</a>
          </div>
        </div>
        <div className="footerStats">
          <span><strong>$2.7M</strong>raised for students</span>
          <span><strong>25,000+</strong>student organizers</span>
          <span><strong>100%</strong>free, forever</span>
        </div>
        <div className="footerBottom">
          <div>
            <Image src="/howtohackathon.svg" alt="" width={42} height={42} />
            <p>A 501(c)(3) non-profit helping student hackathons raise funds and run world-class events at zero cost.</p>
          </div>
          <nav>
            <strong>Services</strong>
            <a href="#services">Sponsorship Acquisition</a>
            <a href="#services">Branding & Marketing</a>
            <a href="#services">Event Planning</a>
            <a href="#services">Resources Library</a>
          </nav>
          <nav>
            <strong>Company</strong>
            <a href="#about">About Us</a>
            <a href="#impact">Our Impact</a>
            <a href="#team">Join Our Team</a>
            <a href="#corporate">H2H for Corporate Hackathons</a>
          </nav>
          <nav>
            <strong>Get Involved</strong>
            <a href={supportUrl}>Apply for Support</a>
            <a href="#sponsor">Become a Sponsor</a>
            <a href="https://www.howtohackathon.org/donate">Donate</a>
            <a href="mailto:humans@howtohackathon.org">Contact Us</a>
          </nav>
          <nav>
            <strong>Direct contacts</strong>
            <a href="mailto:humans@howtohackathon.org"><Mail size={15} />humans@howtohackathon.org</a>
            <a href="mailto:students@howtohackathon.org"><Mail size={15} />students@howtohackathon.org</a>
            <a href="mailto:sponsors@howtohackathon.org"><Mail size={15} />sponsors@howtohackathon.org</a>
            <a href="https://linkedin.com/company/howtohackathon"><Linkedin size={15} />LinkedIn</a>
            <a href="https://github.com/HowToHackathon"><Github size={15} />GitHub</a>
          </nav>
        </div>
        <div className="legalLine">
          <span>© 2025 HowToHackathon. All rights reserved.</span>
          <span>Privacy Policy · Terms of Service · Cookie Policy</span>
        </div>
      </footer>
      </Reveal>
    </main>
  );
}

import {
  BadgeDollarSign,
  BookOpen,
  BriefcaseBusiness,
  CalendarCheck,
  GraduationCap,
  LayoutGrid,
  Network,
  Rocket,
  ShieldCheck,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

export type IconComponent = LucideIcon;
export type TextListTuple = [string, string, string, string, string[]];

export const supportUrl = "https://forms.tleem.org/forms/howtohackathon-student";

export const navLinks = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Impact", "/impact"],
  ["Sponsor", "/sponsor"],
  ["Corporate", "/corporate"],
  ["Team", "/team"],
  ["Contact", "/contact"],
];

export const sponsorLogos: Array<[string, string]> = [
  ["/logos/desmos.png", "Desmos"],
  ["/logos/onepassword.png", "1Password"],
  ["/logos/echo3d.png", "echo3D"],
  ["/logos/jetbrains.png", "JetBrains"],
  ["/logos/yrifellowship.png", "YRI Fellowship"],
];

export const services = [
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
    icon: LayoutGrid,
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

export const timeline = [
  ["2019", "Founded at UC Berkeley by a single student organizer with a vision."],
  ["2021", "Crossed $500K in total sponsorships secured. First cross-university partnerships."],
  ["2022", "Recognized as a 501(c)(3) non-profit. Team expanded to 12 volunteers."],
  ["2023", "Surpassed 10,000 students reached. Supported 40+ hackathons nationwide."],
  ["2024", "$2.7M raised. 25,000+ students. The largest student hackathon agency in the world."],
];

export const values = [
  ["Radically free.", "We believe financial barriers should never stop a great hackathon. Every service, every resource, every hour we spend is free."],
  ["Student-first.", "We are students, built by students, for students. Every decision is filtered through one question: does this help the organizer?"],
  ["Relentlessly helpful.", "We don't hand you a PDF and disappear. We walk alongside your team through every email, every pitch, every event-day crisis."],
  ["Proof over promise.", "$2.7M raised is the sum of hundreds of individual wins we helped create, one hackathon at a time."],
];

export const process = [
  ["Apply", "Fill out a quick form. We review every application within 48 hours."],
  ["Match", "We assign a dedicated advisor who knows your school and region."],
  ["Build", "We start working on sponsorships, branding, and logistics together."],
  ["Launch", "You run a world-class event. We stay on-call throughout."],
];

export const hackathons = [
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

export const testimonials = [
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

export const sponsorBenefits: Array<[IconComponent, string, string]> = [
  [Users, "Top-tier recruiting pipeline", "Hackathon participants are self-selecting. They show up on a weekend to build things, which is exactly the candidate signal companies want."],
  [Network, "Brand awareness at scale", "Your logo, products, and name reach thousands of students across multiple events, building early affinity with tomorrow's engineers."],
  [Target, "Live product feedback", "Students build with your APIs, tools, and platforms during the event. You get real-world usage, feedback, and adoption."],
  [ShieldCheck, "Guaranteed impact, zero risk", "We manage logistics, accountability, and reporting. You sponsor and get results while we handle everything in between."],
];

export const sponsorTiers: TextListTuple[] = [
  ["Bronze", "$500-$1,500", "50-200 students", "Entry-level", ["Logo on event website", "Social media shoutout", "Access to participant resumes", "Branded swag in event kit"]],
  ["Silver", "$1,500-$5,000", "200-600 students", "Most common", ["Everything in Bronze", "Branded challenge / prize track", "Booth or virtual presence", "Speaking slot: 5 min", "Direct resume access portal"]],
  ["Gold", "$5,000-$15,000", "500-2,000 students", "Best ROI", ["Everything in Silver", "Title / presenting sponsorship", "Keynote speaking slot: 15 min", "Dedicated recruiting session", "Judging panel seat", "Co-branded promotional content"]],
  ["Enterprise", "Custom", "Unlimited reach", "Let's talk", ["Fully tailored package", "Multi-event sponsorship deals", "API / product integration opportunities", "Exclusive category sponsorship", "Strategic partnership agreement"]],
];

export const corporateEvents: Array<[IconComponent, string, string]> = [
  [Rocket, "Internal Innovation Sprints", "Mobilize engineering, product, and design teams around a shared challenge. Build culture, surface hidden talent, and ship ideas that go somewhere."],
  [LayoutGrid, "External Developer Events", "Invite API users, developer communities, or customers to build on your platform. Drive adoption, content, and ecosystem relationships."],
  [GraduationCap, "University Recruiting Events", "Tap relationships with 100+ campus organizations to run recruiting hackathons that attract top student talent directly into your pipeline."],
  [BriefcaseBusiness, "Customer & Partner Summits", "Transform a standard conference into a hands-on build event. Customers leave with prototypes, relationships, and real excitement."],
];

export const corporatePlans: TextListTuple[] = [
  ["Starter", "$2,500", "Up to 50 participants", "Perfect for first-time corporate hackathons or small internal innovation sprints.", ["Event concept and theme development", "Judging criteria and scoring framework", "Participant communication templates", "Run-of-show and logistics playbook", "Post-event impact summary"]],
  ["Growth", "$7,500", "Up to 200 participants", "Full-service planning with branding and a dedicated advisor.", ["Everything in Starter", "Full visual identity and branded assets", "Sponsor network introductions", "Dedicated HowToHackathon advisor", "Speaker and mentor sourcing", "Real-time day-of support"]],
  ["Enterprise", "Custom", "Unlimited scale", "Multi-event programs, global rollouts, and white-glove execution.", ["Everything in Growth", "Multi-event and annual retainer", "White-label event branding", "Global participant network access", "Executive keynote sourcing", "Custom reporting and analytics"]],
];

export const faqs = [
  "How is this different from hiring an event agency?",
  "Can you help us source participants if we don't have a community?",
  "Can we support multiple events or global offices?",
  "How far in advance do we need to engage you?",
  "How does sponsor money get to students?",
  "Do you handle the organizer logistics?",
];

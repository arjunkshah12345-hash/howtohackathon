import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Mail } from "lucide-react";
import { navLinks, supportUrl } from "@/app/site-data";

export function SiteHeader() {
  return (
    <nav className="siteHeader" aria-label="Primary navigation">
      <Link href="/" className="siteBrand" aria-label="HowToHackathon home">
        <Image src="/howtohackathon.svg" alt="" width={32} height={32} priority />
        <span>HowToHackathon</span>
      </Link>
      <div className="siteNav">
        {navLinks.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </div>
      <div className="siteActions">
        <Link href="/contact" className="siteGhostAction">
          Contact
        </Link>
        <a href={supportUrl} className="siteAction">
          Get Support
          <ChevronRight size={15} />
        </a>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className="siteFooter">
      <div className="footerCallout">
        <span className="tinyBadge">Free for every student organizer</span>
        <h2>Your next hackathon starts here.</h2>
        <p>
          Student organizers, sponsors, press, and partners can reach the team directly.
          Real people read every message, usually within a few hours on weekdays.
        </p>
        <div className="heroActions">
          <a href={supportUrl} className="buttonPrimary">
            Apply for Support
            <ArrowRight size={17} />
          </a>
          <Link href="/impact" className="buttonGhost">
            See our impact
          </Link>
        </div>
      </div>
      <div className="footerStats">
        <span>
          <strong>$2.7M</strong> raised for students
        </span>
        <span>
          <strong>25,000+</strong> students reached
        </span>
        <span>
          <strong>100%</strong> free, forever
        </span>
      </div>
      <div className="footerGrid">
        <div>
          <Image src="/howtohackathon.svg" alt="" width={42} height={42} />
          <p>
            A 501(c)(3) non-profit helping student hackathons raise funds and run
            world-class events at zero cost.
          </p>
        </div>
        <nav>
          <strong>Services</strong>
          <Link href="/services">Sponsorship Acquisition</Link>
          <Link href="/services">Branding & Marketing</Link>
          <Link href="/services">Event Planning</Link>
          <Link href="/services">Resources Library</Link>
        </nav>
        <nav>
          <strong>Company</strong>
          <Link href="/about">About Us</Link>
          <Link href="/impact">Our Impact</Link>
          <Link href="/team">Join Our Team</Link>
          <Link href="/sponsor">Sponsor a Hackathon</Link>
          <Link href="/corporate">H2H for Corporate Hackathons</Link>
        </nav>
        <nav>
          <strong>Get Involved</strong>
          <a href={supportUrl}>Apply for Support</a>
          <Link href="/sponsor">Become a Sponsor</Link>
          <a href="https://www.howtohackathon.org/donate">Donate</a>
          <a href="mailto:humans@howtohackathon.org">Contact Us</a>
        </nav>
        <nav>
          <strong>Direct contacts</strong>
          <a href="mailto:humans@howtohackathon.org">
            <Mail size={15} />
            humans@howtohackathon.org
          </a>
          <a href="mailto:students@howtohackathon.org">
            <Mail size={15} />
            students@howtohackathon.org
          </a>
          <a href="mailto:sponsors@howtohackathon.org">
            <Mail size={15} />
            sponsors@howtohackathon.org
          </a>
          <a href="https://linkedin.com/company/howtohackathon">LinkedIn</a>
          <a href="https://github.com/HowToHackathon">GitHub</a>
        </nav>
      </div>
      <div className="legalLine">
        <span>© 2025 HowToHackathon. All rights reserved.</span>
        <span>Privacy Policy · Terms of Service · Cookie Policy</span>
      </div>
    </footer>
  );
}

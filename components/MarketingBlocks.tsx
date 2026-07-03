import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal, RevealWords } from "@/components/Reveal";

type HeroAction = {
  href: string;
  label: string;
  external?: boolean;
};

type PageHeroProps = {
  eyebrow?: string;
  title: ReactNode;
  lead: ReactNode;
  primary: HeroAction;
  secondary?: HeroAction;
  meta?: ReactNode;
  media: ReactNode;
  reverse?: boolean;
};

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
};

type StatBandProps = {
  stats: Array<[string, string]>;
};

export function PageShell({ children }: { children: ReactNode }) {
  return <main className="sitePage">{children}</main>;
}

export function PageHero({
  eyebrow,
  title,
  lead,
  primary,
  secondary,
  meta,
  media,
  reverse,
}: PageHeroProps) {
  return (
    <section className={`pageHero ${reverse ? "pageHeroReverse" : ""}`.trim()}>
      <div className="pageHeroCopy">
        {eyebrow ? (
          <Reveal delay={20}>
            <p className="eyebrow">{eyebrow}</p>
          </Reveal>
        ) : null}
        <h1 className="heroTitle">
          {typeof title === "string" ? <RevealWords text={title} /> : <Reveal>{title}</Reveal>}
        </h1>
        <Reveal delay={60}>
          <p className="heroLead">{lead}</p>
        </Reveal>
        <Reveal delay={90}>
          <div className="heroActions">
          {primary.external ? (
            <a className="buttonPrimary" href={primary.href} target="_blank" rel="noreferrer">
              {primary.label}
              <ArrowRight size={16} />
            </a>
          ) : (
            <Link className="buttonPrimary" href={primary.href}>
              {primary.label}
              <ArrowRight size={16} />
            </Link>
          )}
          {secondary ? (
            secondary.external ? (
              <a className="buttonGhost" href={secondary.href} target="_blank" rel="noreferrer">
                {secondary.label}
              </a>
            ) : (
              <Link className="buttonGhost" href={secondary.href}>
                {secondary.label}
              </Link>
            )
          ) : null}
          </div>
        </Reveal>
        {meta ? (
          <Reveal delay={120}>
            <div className="heroMeta">{meta}</div>
          </Reveal>
        ) : null}
      </div>
      <div className="pageHeroVisual">{media}</div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, lead }: SectionHeadingProps) {
  return (
    <header className="sectionHeading">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {lead ? <p>{lead}</p> : null}
    </header>
  );
}

export function StatBand({ stats }: StatBandProps) {
  return (
    <div className="statBand">
      {stats.map(([value, label]) => (
        <div key={`${value}-${label}`} className="statItem">
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

export function LogoMarquee({
  label,
  logos,
}: {
  label: string;
  logos: Array<[string, string]>;
}) {
  return (
    <section className="logoMarqueeWrap" aria-label={label}>
      <p className="marqueeLabel">{label}</p>
      <div className="logoMarquee" aria-hidden="true">
        <div className="logoMarqueeTrack">
          {[...logos, ...logos].map(([src, alt], index) => (
            <span className="logoChip" key={`${alt}-${index}`}>
              <Image src={src} alt={alt} width={132} height={44} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SimpleCardGrid({
  items,
}: {
  items: Array<{
    title: string;
    body: string;
    href?: string;
    image?: string;
    eyebrow?: string;
  }>;
}) {
  return (
    <div className="simpleGrid">
      {items.map((item) => {
        const inner = (
          <>
            {item.image ? (
              <div className="simpleCardImage">
                <Image src={item.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
            ) : null}
            {item.eyebrow ? <span className="cardEyebrow">{item.eyebrow}</span> : null}
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </>
        );

        return item.href ? (
          <Link className="simpleCard" href={item.href} key={item.title}>
            {inner}
          </Link>
        ) : (
          <article className="simpleCard" key={item.title}>
            {inner}
          </article>
        );
      })}
    </div>
  );
}

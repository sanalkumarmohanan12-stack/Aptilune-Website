import Image from "next/image";
import Link from "next/link";
import { DemoForm } from "@/components/demo/demo-form";
import { Studio } from "@/components/home/studio";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { BrandSwitch } from "@/components/home/brand-switch";
import { HeroStage } from "@/components/motion/hero-stage";
import { LineArt } from "@/components/motion/line-art";
import { ScrollLit } from "@/components/motion/scroll-lit";
import { WeekFilm } from "@/components/motion/week-film";
import { Words } from "@/components/motion/words";
import { TOUR_URL } from "@/lib/brand";
import { AUDIENCES, DEMO, EXAMPLES, FAQ, FEATURES, HERO, HOW, MANIFESTO, SUNDAY, TRUST, TRY, YOURS } from "@/lib/content";
import s from "./page.module.css";

/** The home page: what Aptilune is, how it works, what it does, and a way to see it. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Audiences />
      <Manifesto />
      <How />
      <Features />
      <Examples />
      <Try />
      <Yours />
      <Trust />
      <Demo />
      <Faq />
    </>
  );
}

function Hero() {
  return (
    <section className={`${s.heroPremium} block-blue`} data-guide="hero">
      <HeroStage />
      <div className={`wrap ${s.heroInner}`}>
        <div className={s.heroLead}>
          <p className={s.heroEyebrow}>
            <span /> AI that teaches what your organisation knows
          </p>
          <h1 className={s.kinetic}>
            {HERO.lines.map((line, i) => (
              <span key={line} className={s.kLine}>
                <span className={i === HERO.lines.length - 1 ? `${s.kInner} sunset-text` : s.kInner} style={{ "--i": i } as React.CSSProperties}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p className={s.heroLeadText}>{HERO.text}</p>
          <div className={s.actions}>
            <Link href="/#demo" className="btn">
              {HERO.primary}
            </Link>
            <Link href="/#how" className="btn-quiet">
              <Icon name="play" className="size-4 text-mint" />
              {HERO.secondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Audiences() {
  return (
    <div className={s.audiences}>
      <p className="wrap">Made for</p>
      {/* The list twice over, sliding left forever; the copy is hidden from screen readers. */}
      <div className={s.ribbon}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined}>
            {[...AUDIENCES, ...AUDIENCES].map((a, i) => (
              <li key={i} className={s[a.tone]}>
                <Icon name={a.icon} className="size-4.5" />
                {a.label}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** The prologue to the week: one statement that lights up as it is scrolled through. */
function Manifesto() {
  return (
    <section className={s.manifesto} aria-label="Sunday night">
      <div className="wrap">
        <ScrollLit
          text={MANIFESTO}
          art={<Image src={SUNDAY.image} alt={SUNDAY.alt} width={1536} height={1024} sizes="36vw" />}
        />
      </div>
    </section>
  );
}

function How() {
  return (
    <section id="how" className={s.how} data-guide="how">
      <div className="wrap">
        <Head title={HOW.title} text={HOW.text} paint="path-text" />
      </div>
      <WeekFilm days={HOW.steps} />
    </section>
  );
}

/**
 * A section heading, laid out like a magazine: a big two-part headline on the left with its second
 * part painted, and the line that explains it beside it. `stacked` puts the line underneath, for
 * headings that share their row with something else.
 */
function Head({
  title,
  text,
  paint = "sunset-text",
  stacked = false,
}: {
  title: readonly [string, string] | readonly string[];
  text?: string;
  paint?: "sunset-text" | "path-text";
  stacked?: boolean;
}) {
  return (
    <Reveal className={stacked ? s.headStacked : s.head}>
      <h2 className={s.sectionTitle}>
        <Words text={title[0]} /> <Words text={title[1]} start={title[0].split(" ").length} className={paint} />
      </h2>
      {text && <p className={s.sectionText}>{text}</p>}
    </Reveal>
  );
}

function Features() {
  return (
    <section id="features" className={s.section} data-guide="features">
      <div className="wrap">
        <Head title={FEATURES.title} text={FEATURES.text} />
        <ul className={s.bento}>
          {FEATURES.items.map((f, i) => (
            <Reveal
              as="li"
              tilt
              key={f.title}
              delay={(i % 3) * 0.08}
              className={`${s.feature} ${s[f.tone]} ${"wide" in f && f.wide ? s.featureWide : ""}`}
            >
              <div className={s.featureArt}>
                <LineArt shapes={[f.art]} size={0.4} ink={f.tone === "gold" ? "dark" : "light"} accent={f.tone === "gold" ? "255,77,79" : undefined} className={s.featureCanvas} />
              </div>
              <div className={s.featureText}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Examples() {
  return (
    <section id="examples" className={s.section} data-guide="examples">
      <div className="wrap">
        <Head title={EXAMPLES.title} text={EXAMPLES.text} paint="path-text" />
        <ul className={s.exampleGrid}>
          {EXAMPLES.items.map((e, i) => (
            <Reveal as="li" tilt key={e.title} delay={i * 0.1} className={`${s.example} ${s[e.tone]}`}>
              <div className={s.examplePhoto}>
                <Image src={e.src} alt={e.alt} width={1536} height={1024} sizes="(max-width: 900px) 92vw, 30vw" className={s.exampleImg} />
                <span className={s.exampleTag}>{e.tag}</span>
                <span className={s.exampleLive}>
                  <i /> {e.live}
                </span>
              </div>
              <div className={s.exampleBody}>
                <p className={s.exampleWhen}>{e.when}</p>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Try() {
  return (
    <section id="try" className={`${s.section} ${s.try}`} data-guide="try">
      <div className="wrap">
        <Head title={TRY.title} text={TRY.text} />
        <Reveal className={s.studioWrap}>
          <Studio />
        </Reveal>
      </div>
    </section>
  );
}

function Yours() {
  return (
    <section className={`${s.section} ${s.yours}`} data-guide="yours">
      <div className={`wrap ${s.split}`}>
        <Head title={YOURS.title} text={YOURS.text} stacked paint="path-text" />
        <Reveal>
          <BrandSwitch />
        </Reveal>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className={`${s.section} ${s.trust} block-yellow`} data-guide="trust">
      <div className="wrap">
        <Head title={TRUST.title} />
        <ul className={s.trustGrid}>
          {TRUST.items.map((t, i) => (
            <Reveal as="li" tilt key={t.title} delay={i * 0.08} className={`${s.trustItem} ${s[t.tone]}`}>
              <div className={s.trustArt}>
                <LineArt shapes={[t.icon]} size={0.4} className={s.featureCanvas} />
              </div>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Demo() {
  return (
    <section id="demo" className={`${s.section} ${s.demo} block-red`} data-guide="demo">
      <div className={`wrap ${s.demoGrid}`}>
        <div>
          <Head title={DEMO.title} text={DEMO.text} stacked />
          <div className={s.demoHelper} aria-hidden="true">
            <LineArt shapes={["globe", "cards"]} size={0.36} className={s.featureCanvas} />
          </div>
        </div>
        <Reveal className={`${s.formCard} on-light`}>
          <DemoForm tourUrl={TOUR_URL} />
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className={`${s.section} ${s.faqSection}`} data-guide="faq">
      <div className="wrap">
        <Reveal className={s.head}>
          <h2 className={s.sectionTitle}>
            <Words text={FAQ.title} />
          </h2>
        </Reveal>
        <div className={s.faq}>
          {FAQ.items.map((f, i) => (
            <details key={f.q} className={s[(["coral", "mint", "gold", "teal", "peach"] as const)[i % 5]]}>
              <summary>
                {f.q}
                <span aria-hidden="true">
                  <Icon name="plus" className="size-4" />
                </span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

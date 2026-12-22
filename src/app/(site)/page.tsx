import Image from "next/image";
import Link from "next/link";
import { DemoForm } from "@/components/demo/demo-form";
import { Studio } from "@/components/home/studio";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { BrandSwitch } from "@/components/home/brand-switch";
import { CourseFilm } from "@/components/motion/course-film";
import { HeroChat } from "@/components/motion/hero-chat";
import { RotatingWord } from "@/components/motion/rotating-word";
import { ScrollLit } from "@/components/motion/scroll-lit";
import { StepsStory } from "@/components/motion/steps-story";
import { Words } from "@/components/motion/words";
import { TOUR_URL } from "@/lib/brand";
import { AUDIENCES, DEMO, EXAMPLES, FAQ, FEATURES, HERO, HOW, MANIFESTO, TRUST, TRY, YOURS } from "@/lib/content";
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

/* Clay objects that drift around the hero scene. Positions are percentages of the scene. */
const FLOATERS = [
  { src: "/art-v5/obj-card.webp", x: 5, y: 7, w: 21, dur: 7, delay: 0, tilt: -8 },
  { src: "/art-v5/obj-check.webp", x: 33, y: 3, w: 11, dur: 5.5, delay: 0.8, tilt: 6 },
  { src: "/art-v5/obj-star.webp", x: 80, y: 5, w: 12, dur: 6.5, delay: 0.3, tilt: 10 },
  { src: "/art-v5/obj-moon.webp", x: 85, y: 33, w: 11, dur: 8, delay: 1.2, tilt: -12 },
  { src: "/art-v5/obj-cap.webp", x: 3, y: 60, w: 13, dur: 7.5, delay: 0.5, tilt: -6 },
];

function Hero() {
  return (
    <section className={s.hero} data-guide="hero">
      <div className={s.glows} aria-hidden="true">
        <i className={s.glowCoral} />
        <i className={s.glowMint} />
        <i className={s.glowGold} />
      </div>
      <div className={`wrap ${s.heroGrid}`}>
        <div className={s.heroCopy}>
          <h1 className={s.heroTitle}>
            <Words text={HERO.title} now />{" "}
            <span className={s.highlight}>
              <RotatingWord words={HERO.rotate} className="sunset-text" />
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 14C60 5 130 3 200 7s70 6 96 3" />
              </svg>
            </span>
          </h1>
          <p className={s.heroText}>{HERO.text}</p>
          <div className={s.actions}>
            <Link href="/#demo" className="btn">
              {HERO.primary}
            </Link>
            <Link href="/#try" className="btn-quiet">
              <Icon name="play" className="size-4 text-mint" />
              {HERO.secondary}
            </Link>
          </div>
        </div>

        <div className={s.scene}>
          <div className={s.blob} aria-hidden="true" />
          <Image
            src="/art-v5/hero-scene.webp"
            alt="A learner on a beanbag with a laptop, smiling at Aptilune’s friendly AI tutor"
            width={1400}
            height={1001}
            preload
            sizes="(max-width: 1000px) 100vw, 55vw"
            className={s.sceneImg}
          />
          {FLOATERS.map((f) => (
            <Image
              key={f.src}
              src={f.src}
              alt=""
              width={400}
              height={400}
              sizes="12vw"
              className={`float ${s.floater}`}
              style={
                {
                  left: `${f.x}%`,
                  top: `${f.y}%`,
                  width: `${f.w}%`,
                  "--dur": `${f.dur}s`,
                  "--delay": `${-f.delay}s`,
                  "--tilt": `${f.tilt}deg`,
                } as React.CSSProperties
              }
            />
          ))}
          <HeroChat {...HERO.bubbles} />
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

/** Why Aptilune exists, told in one statement that lights up as it is scrolled through. */
function Manifesto() {
  return (
    <section className={s.manifesto} aria-label="Why we built Aptilune">
      <div className="wrap">
        <ScrollLit text={MANIFESTO} />
      </div>
    </section>
  );
}

function How() {
  return (
    <section id="how" className={s.how} data-guide="how">
      <div className="wrap">
        <Head title={HOW.title} text={HOW.text} paint="path-text" />
        <StepsStory steps={HOW.steps} />
        <Reveal className={s.filmWrap}>
          <p className={s.filmCaption}>
            <span className={s.filmLive} /> {HOW.film}
          </p>
          <CourseFilm />
        </Reveal>
      </div>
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
                <Image src={f.image} alt="" width={600} height={600} sizes="(max-width: 900px) 60vw, 22vw" className={s.featureImg} />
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
                <Image src={e.src} alt={e.alt} width={900} height={900} sizes="(max-width: 900px) 80vw, 26vw" className={s.exampleImg} />
                <span className={s.exampleTag}>{e.tag}</span>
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
    <section className={`${s.section} ${s.light}`} data-guide="yours">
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
    <section className={`${s.section} ${s.trust}`} data-guide="trust">
      <div className="wrap">
        <Head title={TRUST.title} />
        <ul className={s.trustGrid}>
          {TRUST.items.map((t, i) => (
            <Reveal as="li" tilt key={t.title} delay={i * 0.08} className={`${s.trustItem} ${s[t.tone]}`}>
              <span className={s.trustIcon}>
                <Icon name={t.icon} className="size-6" />
              </span>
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
    <section id="demo" className={`${s.section} ${s.demo}`} data-guide="demo">
      <div className={`wrap ${s.demoGrid}`}>
        <div>
          <Head title={DEMO.title} text={DEMO.text} stacked />
          <div className={s.demoHelper} aria-hidden="true">
            <Image src="/art-v5/robot-wave.webp" alt="" width={600} height={600} sizes="14rem" className={`float ${s.demoHelperImg}`} />
          </div>
        </div>
        <Reveal className={s.formCard}>
          <DemoForm tourUrl={TOUR_URL} />
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className={`${s.section} ${s.light} ${s.faqSection}`} data-guide="faq">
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

import Image from "next/image";
import Link from "next/link";
import { CONTACTS } from "@/config";
import { content } from "@/content";
import { primaryButton, secondaryButton } from "@/components/landing/classes";

const cta = `${primaryButton} w-full sm:w-auto`;
const ctaGhost = `${secondaryButton} w-full sm:w-auto`;
import { CaseCarousel } from "@/components/landing/CaseCarousel";
import { ConsultWidget } from "@/components/landing/ConsultWidget";
import { CtaLink } from "@/components/landing/CtaLink";
import { FaqList } from "@/components/landing/FaqList";
import { FestiveShape } from "@/components/landing/FestiveShape";
import { Header } from "@/components/landing/Header";
import { SenseMark } from "@/components/landing/SenseMark";
import { PinnedRobot } from "@/components/landing/PinnedRobot";
import { PriceOffer } from "@/components/landing/PriceOffer";
import { Reveal, ScrollProgress } from "@/components/landing/ScrollEffects";
import { ProgramDays } from "@/components/landing/ProgramDays";
import { RegisterForms } from "@/components/landing/RegisterForms";
import { StickyCta } from "@/components/landing/StickyCta";
import { WinterField } from "@/components/landing/WinterField";

export default function HomePage() {
  return (
    <div id="top" className="relative min-h-screen overflow-x-hidden pb-24 lg:pb-0">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[#05070b]" />
        <div className="orb orb-follow left-[-10%] top-[-8%] h-[28rem] w-[28rem] bg-cyan-400/16" />
        <div className="orb orb-follow right-[-8%] top-[12%] h-[24rem] w-[24rem] bg-amber-400/12" />
        <div className="orb orb-follow bottom-[8%] left-[30%] h-[22rem] w-[22rem] bg-teal-500/10" />
        <div className="orb orb-follow bottom-[-8%] right-[6%] h-[20rem] w-[20rem] bg-[#e23d3d]/16" />
        <WinterField />
        <FestiveShape src="/images/xmas-bauble.png" className="-left-28 top-[18%] hidden w-44 xl:block" />
        <FestiveShape src="/images/xmas-star.png" className="-right-28 top-[52%] hidden w-48 xl:block" />
        <FestiveShape src="/images/xmas-snow.png" className="-left-24 bottom-24 hidden w-36 xl:block" />
        <div className="absolute inset-0 grid-fade opacity-70" />
      </div>

      <ScrollProgress />
      <Header />
      <main className="relative z-10">
        <Hero />
        <Reveal>
          <Pain />
        </Reveal>
        <Reveal>
          <Vibe />
        </Reveal>
        <Reveal>
          <Result />
        </Reveal>
        <Reveal>
          <Format />
        </Reveal>
        <Reveal>
          <Program />
        </Reveal>
        <Reveal>
          <Cases />
        </Reveal>
        <Reveal>
          <Audience />
        </Reveal>
        <Reveal>
          <Expert />
        </Reveal>
        <Reveal>
          <Terms />
        </Reveal>
        <Reveal>
          <Faq />
        </Reveal>
        <Reveal>
          <Register />
        </Reveal>
        <Reveal>
          <FinalCta />
        </Reveal>
        {/* Отзывы: блок скрыт, пока нет подтверждённых отзывов участников. */}
      </main>
      <Footer />
      <ConsultWidget />
      <StickyCta />
    </div>
  );
}

function Eyebrow({ children }: { children: string }) {
  return <p className="text-xs uppercase tracking-[0.22em] text-cyan-300">{children}</p>;
}

const heroSpots = ["left-0 top-[4.25rem]", "right-0 top-[6.5rem]", "left-0 top-[10rem]", "right-0 top-[10.6rem]"];

function HeroActions() {
  return (
    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
      <CtaLink href="/#register" label="hero-primary" className={cta}>
        {content.hero.ctaPrimary}
      </CtaLink>
      <CtaLink href="/#program" label="hero-program" className={ctaGhost}>
        {content.hero.ctaSecondary}
      </CtaLink>
    </div>
  );
}

function HeroFact({ fact, compact = false }: { fact: (typeof content.hero.facts)[number]; compact?: boolean }) {
  if (compact) {
    return (
      <div className="rounded-xl border border-white/15 bg-[#0c1218]/92 px-2.5 py-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.4)] backdrop-blur-md">
        <p className="text-[11px] font-semibold leading-4 text-white">{fact.value}</p>
        <p className="mt-0.5 text-[10px] leading-3 text-slate-300">{fact.label}</p>
      </div>
    );
  }
  return (
    <div className="holiday-card glass rounded-2xl px-4 py-2.5">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-white">{fact.value}</p>
        <SenseMark name={fact.mark} />
      </div>
      <p className="mt-1 text-xs leading-5 text-slate-400">{fact.label}</p>
    </div>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6 lg:pb-28 lg:pt-20">
      <FestiveShape src="/images/xmas-gift.png" className="right-0 top-0 w-14 sm:w-24 lg:right-8 lg:top-12 lg:w-44" />
      <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="relative z-10 text-xs font-medium tracking-wide text-red-200 lg:hidden">{content.hero.badgeShort}</p>
          <div className="hidden max-w-full flex-wrap items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1.5 text-left text-xs font-medium leading-5 text-cyan-200 lg:inline-flex">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-cyan-300" />
            {content.hero.badge}
          </div>
          <h1 className="font-display relative z-10 mt-4 max-w-xl text-[clamp(1.65rem,3.5vw,2.7rem)] leading-[1.15] tracking-tight text-white [text-shadow:0_2px_16px_rgba(5,7,11,0.85)]">
            Вайбкодим вашего AI-агента <span className="text-cyan-200">за 3 дня</span>
          </h1>
          <p className="relative z-10 mt-2 max-w-xl text-base leading-6 text-slate-300 [text-shadow:0_2px_16px_rgba(5,7,11,0.9)] sm:text-lg sm:leading-7">
            Опишите задачу <span className="text-white">словами</span>, и ИИ напишет код. За три дня вы получите{" "}
            <span className="text-white">свой сайт</span> и агентов для продаж, заявок, переписки и презентаций.{" "}
            <span className="text-cyan-200">Без программирования</span>, на вашем ноутбуке.
          </p>
          <div className="relative mt-4 hidden gap-2 lg:grid lg:grid-cols-2">
            {content.hero.facts.map((fact) => (
              <HeroFact key={fact.value} fact={fact} />
            ))}
          </div>
          <div className="relative z-30 mt-1 lg:hidden">
            <div className="relative h-[26.5rem]">
              <PinnedRobot />
              {content.hero.facts.map((fact, index) => (
                <div key={fact.value} className={`hero-chip absolute z-30 max-w-[8.6rem] ${heroSpots[index]}`}>
                  <HeroFact fact={fact} compact />
                </div>
              ))}
              <div className="absolute inset-x-0 top-[14.6rem] z-30">
                <HeroActions />
                <p className="mt-3 rounded-2xl bg-[#05070b]/80 px-3 py-2 text-xs leading-5 text-slate-200">{content.hero.note}</p>
              </div>
            </div>
          </div>
          <div className="relative z-30 mt-4 hidden lg:block">
            <HeroActions />
          </div>
          <p className="relative z-30 mt-4 hidden max-w-xl text-xs leading-5 text-slate-300 lg:block">{content.hero.note}</p>
        </div>
        <div className="relative hidden lg:block">
          <div className="orb left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 bg-cyan-400/20" />
          <div className="floaty relative mx-auto max-w-md">
            <Image
              src="/images/knot.webp"
              alt=""
              width={460}
              height={500}
              className="mx-auto h-auto w-[78%]"
              priority
            />
            <div className="glass absolute -left-2 top-8 rounded-2xl px-3 py-2 text-xs text-slate-200 sm:left-0">Ваш процесс</div>
            <div className="glass absolute -right-1 top-1/3 rounded-2xl px-3 py-2 text-xs text-slate-200 sm:right-2">Прототип</div>
            <div className="glass absolute bottom-16 left-4 rounded-2xl px-3 py-2 text-xs text-slate-200">Регламент</div>
            <div className="glass absolute bottom-6 right-6 rounded-2xl px-3 py-2 text-xs text-amber-100">90 дней</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pain() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <FestiveShape src="/images/xmas-bell.png" className="right-0 top-0 w-14 sm:w-28" />
      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Eyebrow>{content.pain.eyebrow}</Eyebrow>
          <h2 className="font-display mt-3 text-3xl leading-tight text-white sm:text-4xl">
            Все говорят про ИИ, <span className="text-cyan-200">но как его внедрять?</span>
          </h2>
          <p className="mt-5 text-sm leading-7 text-slate-300">{content.pain.lead}</p>
          <p className="mt-5 text-sm font-medium text-white">{content.pain.missingTitle}</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {content.pain.missing.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-7 text-slate-300">{content.pain.close}</p>
          <CtaLink href="/#register" label="pain" className={`${cta} mt-6`}>
            {content.pain.cta}
          </CtaLink>
        </div>
        <Image src={content.pain.image} alt={content.pain.alt} width={900} height={1200} className="glass h-80 w-full rounded-3xl object-cover lg:h-[32rem]" />
      </div>
    </section>
  );
}

function Vibe() {
  return (
    <section id="vibe" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Image src={content.vibe.image} alt={content.vibe.alt} width={900} height={1200} className="glass h-80 w-full rounded-3xl object-cover lg:h-[28rem]" />
        <div>
          <Eyebrow>{content.vibe.eyebrow}</Eyebrow>
          <h2 className="font-display mt-3 text-3xl leading-tight text-white sm:text-4xl">{content.vibe.title}</h2>
          <p className="mt-5 text-sm leading-7 text-slate-300">{content.vibe.text}</p>
        </div>
      </div>
    </section>
  );
}

function Result() {
  return (
    <section id="result" className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <FestiveShape src="/images/xmas-snow.png" className="right-0 top-0 w-14 sm:w-28" />
      <div className="relative z-10">
      <Eyebrow>{content.result.eyebrow}</Eyebrow>
      <h2 className="font-display mt-3 max-w-2xl text-3xl leading-tight text-white sm:text-4xl">
        Пять рабочих настроек, <span className="text-cyan-200">которые нужны почти каждому бизнесу</span>
      </h2>
      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {content.result.items.map((item) => (
          <li key={item.title} className="holiday-card glass flex items-start gap-3 rounded-2xl px-4 py-4 text-sm text-slate-200">
            <SenseMark name={item.mark} />
            <span>
              <span className="font-medium text-white">{item.title}.</span> {item.text}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-2xl text-sm leading-6 text-slate-400">{content.result.note}</p>
      <CtaLink href="/#register" label="result" className={`${cta} mt-6`}>
        {content.result.cta}
      </CtaLink>
      </div>
    </section>
  );
}

function Format() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <FestiveShape src="/images/xmas-bell.png" className="right-0 top-0 w-14 sm:w-28" />
      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Eyebrow>{content.format.eyebrow}</Eyebrow>
          <h2 className="font-display mt-3 text-3xl leading-tight text-white sm:text-4xl">{content.format.title}</h2>
          <p className="mt-5 text-sm leading-7 text-slate-300">{content.format.text}</p>
          <p className="mt-6 text-sm font-medium text-white">{content.format.groupsTitle}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {content.format.groups.map((group) => (
              <article key={group.title} className="holiday-card glass rounded-2xl px-4 py-4">
                <p className="text-sm text-slate-300">{group.title}</p>
                <p className="font-display mt-1 text-2xl text-white">{group.time}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm leading-6 text-cyan-100">{content.format.dates}</p>
        </div>
        <Image src={content.format.image} alt={content.format.alt} width={900} height={1200} className="glass h-80 w-full rounded-3xl object-cover lg:h-[28rem]" />
      </div>
    </section>
  );
}

function Audience() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <Eyebrow>{content.audience.eyebrow}</Eyebrow>
      <h2 className="font-display mt-3 text-3xl leading-tight text-white sm:text-4xl">{content.audience.title}</h2>
      <div className="mt-8 grid items-start gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <Image src={content.audience.image} alt={content.audience.alt} width={900} height={1200} className="glass h-72 w-full rounded-3xl object-cover lg:h-full" />
        <div className="grid gap-4">
        <article className="glass rounded-3xl p-6">
          <h3 className="font-display text-xl text-white">{content.audience.fitTitle}</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-300">
            {content.audience.fit.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
                {item}
              </li>
            ))}
          </ul>
        </article>
        <article className="glass rounded-3xl p-6">
          <h3 className="font-display text-xl text-white">{content.audience.unfitTitle}</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-300">
            {content.audience.unfit.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-300" />
                {item}
              </li>
            ))}
          </ul>
        </article>
        </div>
      </div>
      <p className="mt-6 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200">
        {content.audience.note}
      </p>
      <div>
        <CtaLink href="/#register" label="audience" className={`${cta} mt-6`}>
          {content.audience.cta}
        </CtaLink>
      </div>
    </section>
  );
}

function Program() {
  return (
    <section id="program" className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <FestiveShape src="/images/xmas-star.png" className="right-0 top-0 w-14 sm:w-28" />
      <div className="relative z-10">
      <Eyebrow>{content.program.eyebrow}</Eyebrow>
      <h2 className="font-display mt-3 max-w-2xl text-3xl leading-tight text-white sm:text-4xl">{content.program.title}</h2>
      <ProgramDays />
      <p className="mt-6 text-sm text-slate-400">{content.program.note}</p>
      <CtaLink href="/#register" label="program" className={`${cta} mt-6`}>
        {content.program.cta}
      </CtaLink>
      </div>
    </section>
  );
}

function Expert() {
  return (
    <section id="expert" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-br from-cyan-400/25 via-transparent to-[#e23d3d]/25 blur-2xl" />
          <div className="glow-border relative overflow-hidden rounded-[2rem] bg-black">
            <Image
              src="/images/speaker.webp"
              alt={content.expert.photoAlt}
              width={800}
              height={1200}
              className="aspect-[4/5] h-auto w-full object-cover object-[center_12%]"
            />
          </div>
        </div>
        <div>
          <Eyebrow>{content.expert.eyebrow}</Eyebrow>
          <h2 className="font-display mt-3 text-3xl leading-tight text-white sm:text-4xl">{content.expert.title}</h2>
          <p className="font-display mt-6 text-3xl text-white">{content.expert.name}</p>
          <p className="mt-3 text-lg text-cyan-200">{content.expert.role}</p>
          <p className="mt-4 text-sm leading-7 text-slate-300">{content.expert.bio}</p>
          <ul className="mt-6 grid gap-3">
            {content.expert.facts.map((fact) => (
              <li key={fact.text} className="holiday-card glass flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-slate-200">
                <SenseMark name={fact.mark} />
                {fact.text}
              </li>
            ))}
          </ul>
          <article className="glass mt-6 overflow-hidden rounded-3xl">
            <Image src={content.expert.forumImage} alt={content.expert.forumAlt} width={1200} height={800} className="h-52 w-full object-cover" />
            <div className="p-5">
              <h3 className="font-display text-xl text-white">{content.expert.agencyTitle}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{content.expert.agency}</p>
              <a
                href={CONTACTS.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${cta} mt-5`}
              >
                {content.expert.agencyCta}
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Cases() {
  return (
    <section id="cases" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <Eyebrow>{content.cases.eyebrow}</Eyebrow>
      <h2 className="font-display mt-3 max-w-2xl text-3xl leading-tight text-white sm:text-4xl">{content.cases.title}</h2>
      <CaseCarousel />
      <a
        href={CONTACTS.siteUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex text-sm text-cyan-200 underline decoration-cyan-300/40 underline-offset-4"
      >
        {content.cases.more}
      </a>
      <div>
        <CtaLink href="/#register" label="cases" className={`${cta} mt-6`}>
          {content.cases.cta}
        </CtaLink>
      </div>
    </section>
  );
}

function Terms() {
  return (
    <section id="terms" className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <FestiveShape src="/images/xmas-gift.png" className="right-0 top-0 w-14 sm:w-28" />
      <div className="relative z-10">
      <Eyebrow>{content.terms.eyebrow}</Eyebrow>
      <h2 className="font-display mt-3 max-w-2xl text-3xl leading-tight text-white sm:text-4xl">{content.terms.title}</h2>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">{content.terms.priceNote}</p>
      <p className="mt-6 text-sm font-medium text-white">{content.terms.includedTitle}</p>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {content.terms.items.map((item) => (
          <li key={item.text} className="holiday-card glass flex items-center gap-3 rounded-2xl px-4 py-4 text-sm text-slate-200">
            <SenseMark name={item.mark} />
            {item.text}
          </li>
        ))}
      </ul>
      <article className="glass mt-4 rounded-3xl p-5">
        <h3 className="text-sm font-medium text-amber-100">{content.terms.extraTitle}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">{content.terms.extra}</p>
      </article>
      </div>
    </section>
  );
}

function Register() {
  return (
    <section id="register" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <Path />
      <div className="mt-12 grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <div className="contents lg:block">
          <div className="order-1">
            <Eyebrow>{content.register.eyebrow}</Eyebrow>
            <h2 className="font-display mt-3 text-3xl leading-tight text-white sm:text-4xl">{content.register.title}</h2>
          </div>
          <PriceOffer className="order-3 lg:mt-4" />
          <p className="order-2 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200 lg:mt-4">
            {content.register.when}
          </p>
          <article className="glass order-5 rounded-3xl p-5 lg:mt-6">
            <h3 className="text-sm font-medium text-amber-100">{content.register.extraTitle}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{content.register.extra}</p>
          </article>
        </div>
        <div className="order-4">
          <RegisterForms />
        </div>
      </div>
    </section>
  );
}

function Path() {
  return (
    <div className="mt-12">
      <Eyebrow>{content.path.eyebrow}</Eyebrow>
      <h2 className="font-display mt-3 text-3xl leading-tight text-white sm:text-4xl">{content.path.title}</h2>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <article className="glass rounded-3xl p-6">
          <h3 className="font-display text-xl text-white">{content.path.personTitle}</h3>
          <ol className="mt-5 space-y-3 text-sm text-slate-300">
            {content.path.person.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="font-display text-cyan-300">0{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </article>
        <article className="glass rounded-3xl p-6">
          <h3 className="font-display text-xl text-white">{content.path.legalTitle}</h3>
          <ol className="mt-5 space-y-3 text-sm text-slate-300">
            {content.path.legal.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="font-display text-cyan-300">0{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  );
}

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <Eyebrow>{content.faq.eyebrow}</Eyebrow>
      <h2 className="font-display mt-3 text-3xl leading-tight text-white sm:text-4xl">{content.faq.title}</h2>
      <FaqList />
    </section>
  );
}

function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="glass glass-holly relative overflow-visible rounded-[2rem] px-6 py-10 sm:px-10">
        <FestiveShape src="/images/xmas-bauble.png" className="-right-2 -top-8 w-16 sm:w-28" />
        <h2 className="font-display max-w-3xl text-3xl leading-tight text-white sm:text-4xl">{content.final.title}</h2>
        <PriceOffer className="mt-5" />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <CtaLink href="/#register" label="final" className={cta}>
            {content.final.cta}
          </CtaLink>
          <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" className={ctaGhost}>
            {content.final.question}
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Image src="/images/asimo-logo.png" alt={content.brand} width={150} height={34} className="logo-blend h-8 w-auto" />
          <p className="mt-4 text-sm text-slate-400">{content.footer.organizer}</p>
          <p className="mt-4 text-xs text-slate-500">{content.footer.copyright}</p>
        </div>
        <div className="grid content-start gap-2 text-sm text-slate-300">
          <a href={`mailto:${CONTACTS.email}`} className="hover:text-white">
            {content.footer.email}
          </a>
          <a href={CONTACTS.phoneHref} className="hover:text-white">
            {content.footer.phone}
          </a>
          <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            {content.footer.telegram}
          </a>
        </div>
        <div className="grid content-start gap-2 text-sm text-slate-300">
          <Link href="/privacy" className="hover:text-white">
            {content.footer.privacy}
          </Link>
          <Link href="/offer" className="hover:text-white">
            {content.footer.offer}
          </Link>
        </div>
      </div>
    </footer>
  );
}

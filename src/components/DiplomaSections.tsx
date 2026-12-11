import Link from "next/link";
import { ArrowLeft, Award, CheckCircle2, Phone, Quote, ShieldCheck, Sparkles } from "lucide-react";
import { CBIC } from "@/lib/content";
import { DIPLOMA, PHONE_DISPLAY, PHONE_HREF } from "@/lib/diploma";
import { VideoCard } from "./VideoCard";

export function DiplomaHero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-white">
      <div aria-hidden className="absolute inset-0 -z-20 bg-cover bg-left opacity-60" style={{ backgroundImage: "url(/images/hero.webp)" }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/95 via-navy-900/90 to-navy-900/95 md:bg-gradient-to-l md:from-navy-950 md:via-navy-900/92 md:to-navy-900/50" />

      <div className="container-x py-14 md:py-20">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-1.5 text-sm font-semibold leading-snug">
          <ShieldCheck className="h-4 w-4 shrink-0 text-gold" aria-hidden />
          {DIPLOMA.accreditation}
        </p>
        <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
          دبلوم <span className="text-gold">مكافحة العدوى</span>
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-blue-50">
          برنامج تدريبي متخصص يؤهّلك لقيادة برامج الوقاية من العدوى ومكافحتها في المنشآت الصحية.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a href="#register" className="btn-gold">
            <ArrowLeft className="h-5 w-5" aria-hidden />
            اشترك الآن مجاناً
          </a>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 rounded-full border border-white/70 px-6 py-3 font-bold transition hover:bg-white/10"
          >
            <Phone className="h-4 w-4" aria-hidden />
            اتصل بنا الآن
          </a>
        </div>
      </div>

      <svg aria-hidden viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-6 w-full text-gold sm:h-9">
        <path fill="currentColor" d="M0 40V22C240 -6 480 6 720 22s560 22 720 -6V40z" />
      </svg>
    </section>
  );
}

export function DiplomaStats() {
  return (
    <section aria-label="معلومات الدبلوم" className="-mt-0 bg-gradient-to-b from-white to-mist py-8">
      <ul className="container-x grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {DIPLOMA.stats.map(({ icon: Icon, value, label }) => (
          <li key={label} className="card flex flex-col items-center gap-1.5 p-4 text-center">
            <Icon className="h-7 w-7 text-brand" strokeWidth={1.6} aria-hidden />
            <span className="text-lg font-black text-navy-900">{value}</span>
            <span className="text-xs font-bold text-slate-500">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function DiplomaOverview() {
  return (
    <section className="py-12">
      <div className="container-x grid items-start gap-8 lg:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="section-title relative pt-3 before:absolute before:start-0 before:top-0 before:h-1 before:w-12 before:rounded before:bg-gold">
            {DIPLOMA.overviewTitle}
          </h2>
          <div className="mt-4 space-y-4 leading-loose text-slate-700">
            {DIPLOMA.overview.map((t) => (
              <p key={t.slice(0, 20)}>{t}</p>
            ))}
          </div>
        </div>
        <ul className="grid gap-3">
          {DIPLOMA.figures.map((f) => (
            <li key={f.big} className="rounded-2xl bg-gradient-to-br from-navy-900 to-navy-700 p-5 text-white shadow-lg">
              <p className="text-3xl font-black text-gold"><bdi dir="ltr">{f.big}</bdi></p>
              <p className="mt-1 text-sm leading-relaxed text-blue-100">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function DiplomaWho() {
  return (
    <section className="bg-mist py-12">
      <div className="container-x">
        <h2 className="section-title">{DIPLOMA.whoTitle}</h2>
        <p className="mt-3 max-w-3xl leading-loose text-slate-700">{DIPLOMA.whoBody}</p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {CBIC.eligible.professions.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="group flex flex-col items-center gap-2 rounded-2xl border border-blue-100 bg-white p-4 text-center shadow-sm transition hover:-translate-y-1 hover:border-brand hover:shadow-lg"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-mist text-brand transition group-hover:bg-brand group-hover:text-white">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <span className="text-xs font-extrabold leading-snug text-navy-900">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function DiplomaBenefits() {
  return (
    <section className="py-12">
      <div className="container-x">
        <h2 className="section-title">{DIPLOMA.benefitsTitle}</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-2" dir="ltr">
          {DIPLOMA.benefits.map((b, i) => (
            <li key={b} className="card flex gap-3 p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-navy-900 text-sm font-black text-gold">
                {i + 1}
              </span>
              <p className="text-sm font-semibold leading-relaxed text-navy-900">{b}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function DiplomaVideoCta() {
  return (
    <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-700 py-12 text-white">
      <div className="container-x grid items-center gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">{DIPLOMA.videoTitle}</h2>
          <p className="mt-3 leading-loose text-blue-100">
            شاهد نبذة عن محتوى الدبلوم وطريقة الدراسة، ثم سجّل بياناتك لتصلك كل التفاصيل.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#register" className="btn-gold">
              <ArrowLeft className="h-5 w-5" aria-hidden />
              اشترك الآن مجاناً
            </a>
            <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 font-bold hover:bg-white/10">
              <Phone className="h-4 w-4" aria-hidden />
              <span dir="ltr">{PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
        <VideoCard className="aspect-video w-full" label="فيديو تعريفي عن الدبلوم" />
      </div>
    </section>
  );
}

export function DiplomaCurriculum() {
  return (
    <section id="courses" className="py-12">
      <div className="container-x">
        <h2 className="section-title">{DIPLOMA.curriculumTitle}</h2>
        <p className="mt-1 text-sm font-bold text-slate-500">Program content / outlines</p>
        <ol className="mt-6 grid gap-3 md:grid-cols-2">
          {DIPLOMA.modules.map((m, i) => (
            <li key={m} className="card relative flex items-center gap-4 overflow-hidden p-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-navy-900 to-navy-700 text-2xl font-black text-gold shadow">
                {i + 1}
              </span>
              <div>
                <p className="text-xs font-bold text-brand">Module {i + 1}</p>
                <p className="font-extrabold leading-snug text-navy-900" dir="ltr">{m}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function DiplomaRelated() {
  const r = DIPLOMA.related;
  return (
    <section className="bg-mist py-12">
      <div className="container-x">
        <h2 className="section-title">{r.title}</h2>
        <Link
          href="/"
          className="card group mt-6 flex flex-col items-start gap-4 p-6 transition hover:-translate-y-1 hover:shadow-xl sm:flex-row sm:items-center"
        >
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gold text-navy-950">
            <Award className="h-8 w-8" aria-hidden />
          </span>
          <span className="flex-1">
            <span className="block text-xl font-extrabold text-navy-900">{r.name}</span>
            <span className="mt-1 block text-slate-600">{r.text}</span>
          </span>
          <span className="inline-flex items-center gap-2 font-extrabold text-brand">
            تفاصيل
            <ArrowLeft className="h-5 w-5 transition group-hover:-translate-x-1" aria-hidden />
          </span>
        </Link>
      </div>
    </section>
  );
}

export function DiplomaWhyImets() {
  return (
    <section className="py-12">
      <div className="container-x">
        <h2 className="section-title text-center">{DIPLOMA.whyTitle}</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DIPLOMA.why.map(({ icon: Icon, title, text }) => (
            <li key={title} className="card p-5 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-mist text-brand">
                <Icon className="h-7 w-7" aria-hidden />
              </span>
              <p className="mt-3 text-lg font-extrabold text-navy-900">{title}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function DiplomaAbout() {
  return (
    <section className="bg-mist py-12">
      <div className="container-x max-w-4xl text-center">
        <h2 className="section-title">{DIPLOMA.aboutTitle}</h2>
        <p className="mt-4 leading-loose text-slate-700">{DIPLOMA.about}</p>
      </div>
    </section>
  );
}

export function DiplomaTestimonials() {
  return (
    <section className="py-12">
      <div className="container-x">
        <h2 className="section-title flex items-center gap-2">
          <Sparkles className="h-7 w-7 text-gold-600" aria-hidden />
          {DIPLOMA.testimonialsTitle}
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {DIPLOMA.testimonials.map((t) => (
            <li key={t.name}>
              <figure className="card h-full p-6">
                <Quote className="h-8 w-8 rotate-180 fill-gold text-gold" aria-hidden />
                <blockquote className="mt-2 text-sm leading-loose text-slate-700">{t.text}</blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-navy-900 font-black text-white">
                    {t.name.replace("د. ", "").charAt(0)}
                  </span>
                  <span className="font-extrabold text-navy-900">{t.name}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function DiplomaFinalCta() {
  return (
    <section className="bg-gradient-to-l from-navy-900 to-navy-800 py-10 text-white">
      <div className="container-x flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-start">
        <p className="flex items-center gap-3 text-2xl font-extrabold leading-snug sm:text-3xl">
          <CheckCircle2 className="hidden h-10 w-10 shrink-0 text-gold sm:block" aria-hidden />
          {DIPLOMA.finalCta}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={PHONE_HREF} className="btn-gold">
            <Phone className="h-5 w-5" aria-hidden />
            اتصل بنا الآن
          </a>
          <a href="#register" className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 font-bold hover:bg-white/10">
            اشترك الآن مجاناً
          </a>
        </div>
      </div>
    </section>
  );
}

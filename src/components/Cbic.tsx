import { ArrowLeft, BadgeCheck, CheckCircle2, Lightbulb, MapPin, ShieldCheck, Sparkles, Target } from "lucide-react";
import "flag-icons/css/flag-icons.min.css";
import { CBIC } from "@/lib/content";
import { ShareButton } from "./ShareButton";

const Q = ({ children, light = false }: { children: React.ReactNode; light?: boolean }) => (
  <h3 className={`text-xl font-extrabold leading-snug sm:text-2xl ${light ? "text-white" : "text-navy-900"}`}>
    {children}
  </h3>
);

const Badge = ({ n, light = false }: { n: number; light?: boolean }) => (
  <span
    aria-hidden
    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-lg font-black ${
      light ? "bg-gold text-navy-950" : "bg-navy-900 text-gold"
    }`}
  >
    {n}
  </span>
);

export function CbicSection() {
  const { intro, eligible, requirements, exam, hard, logistics, why, share } = CBIC;

  return (
    <section id="cbic" className="relative overflow-hidden bg-gradient-to-b from-mist via-white to-mist py-14 sm:py-20">
      <div aria-hidden className="pointer-events-none absolute -start-24 top-10 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -end-24 bottom-10 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />

      <div className="container-x relative">
        <header className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-4 py-1 text-sm font-bold text-gold">
            <Sparkles className="h-4 w-4" aria-hidden />
            دليلك الشامل
          </span>
          <h2 className="mt-4 text-3xl font-black leading-tight text-navy-900 sm:text-4xl">{CBIC.title}</h2>
          <span className="mx-auto mt-4 block h-1 w-20 rounded bg-gold" />
        </header>

        {/* 1 — featured definition card */}
        <article className="relative mt-10 overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-700 p-6 text-white shadow-2xl sm:p-10">
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-8 -start-4 select-none text-[9rem] font-black leading-none text-white/[0.06] sm:text-[13rem]"
            dir="ltr"
          >
            CBIC
          </span>
          <div className="relative grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-center">
            <div>
              <div className="flex items-start gap-3">
                <Badge n={1} light />
                <Q light>{intro.question}</Q>
              </div>
              <div className="mt-5 space-y-4 leading-loose text-blue-50">
                {intro.body.map((t) => (
                  <p key={t.slice(0, 20)}>{t}</p>
                ))}
              </div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {intro.facts.map((f) => (
                <li
                  key={f.big}
                  className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"
                >
                  <ShieldCheck className="h-8 w-8 shrink-0 text-gold" strokeWidth={1.6} aria-hidden />
                  <div>
                    <p className="text-xl font-black text-gold">{f.big}</p>
                    <p className="text-sm font-semibold text-blue-100">{f.small}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* 2 — who can sit the exam */}
          <article className="card p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <Badge n={2} />
              <Q>{eligible.question}</Q>
            </div>
            <p className="mt-4 leading-loose text-slate-700">{eligible.body}</p>
            <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {eligible.professions.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="group flex flex-col items-center gap-2 rounded-2xl border border-blue-100 bg-mist p-3 text-center transition hover:-translate-y-1 hover:border-brand hover:bg-white hover:shadow-lg"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-brand shadow-sm transition group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="text-xs font-extrabold leading-snug text-navy-900">{label}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* 3 — requirements */}
          <article className="card flex flex-col p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <Badge n={3} />
              <Q>{requirements.question}</Q>
            </div>
            <p className="mt-4 leading-loose text-slate-700">{requirements.body}</p>
            <ul className="mt-5 space-y-2.5">
              {requirements.points.map((p) => (
                <li key={p} className="flex items-center gap-3 rounded-xl bg-emerald-50 px-4 py-3 font-extrabold text-emerald-900">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-500" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center gap-2 pt-6 text-sm font-bold text-brand">
              <BadgeCheck className="h-5 w-5" aria-hidden />
              سجّل الآن وابدأ رحلتك نحو الشهادة
            </div>
          </article>
        </div>

        {/* 4 — exam structure */}
        <article className="card mt-6 p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <Badge n={4} />
            <Q>{exam.question}</Q>
          </div>
          <p className="mt-4 text-slate-700">{exam.body}</p>
          <ol className="relative mt-6 grid gap-4 md:grid-cols-3">
            {exam.steps.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl border border-blue-100 bg-gradient-to-b from-white to-mist p-5">
                <span className="absolute -top-3 start-5 rounded-full bg-gold px-3 py-0.5 text-sm font-black text-navy-950 shadow">
                  الجزء {i + 1}
                </span>
                <p className="mt-2 text-lg font-extrabold text-navy-900">{s.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.text}</p>
                {i < exam.steps.length - 1 && (
                  <ArrowLeft
                    aria-hidden
                    className="absolute -start-5 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-gold-600 md:block"
                  />
                )}
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-2xl border-s-4 border-gold bg-gold/10 p-4 leading-loose text-navy-900">{exam.outro}</p>
        </article>

        {/* 5 — is it hard? */}
        <article className="mt-6 overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_-12px_rgba(19,70,184,0.35)] ring-1 ring-blue-100">
          <div className="grid lg:grid-cols-[3fr_2fr]">
            <div className="p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <Badge n={5} />
                <Q>{hard.question}</Q>
              </div>
              <div className="mt-4 space-y-4 leading-loose text-slate-700">
                {hard.body.map((t) => (
                  <p key={t.slice(0, 20)}>{t}</p>
                ))}
              </div>
            </div>
            <aside className="bg-gradient-to-br from-gold to-gold-600 p-6 text-navy-950 sm:p-8">
              <p className="flex items-center gap-2 text-xl font-black">
                <Target className="h-6 w-6" aria-hidden />
                {hard.tipsTitle}
              </p>
              <ul className="mt-4 space-y-3">
                {hard.tips.map((t) => (
                  <li key={t} className="flex items-start gap-2 font-extrabold">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-navy-950/20 pt-4 text-sm font-bold leading-relaxed">{hard.closing}</p>
            </aside>
          </div>
        </article>

        {/* 6 — exam time & place */}
        <article className="card mt-6 p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <Badge n={6} />
            <Q>{logistics.question}</Q>
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {logistics.stats.map((st) => (
              <li
                key={st.big}
                className="rounded-2xl bg-gradient-to-br from-navy-900 to-navy-700 p-4 text-center text-white shadow-lg"
              >
                <p className="text-2xl font-black text-gold sm:text-3xl">{st.big}</p>
                <p className="mt-1 text-xs font-semibold text-blue-100 sm:text-sm">{st.small}</p>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div>
              <p className="flex items-center gap-2 font-extrabold text-navy-900">
                <MapPin className="h-5 w-5 text-brand" aria-hidden />
                {logistics.countriesTitle}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {logistics.countries.map((c) => (
                  <li
                    key={c.iso}
                    className="flex items-center gap-2 rounded-full border border-blue-100 bg-mist px-3 py-1.5 text-sm font-bold text-navy-900"
                  >
                    <span className={`fi fi-${c.iso} rounded-sm`} aria-hidden />
                    {c.name}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 space-y-3 leading-loose text-slate-700">
                {logistics.notes.map((n) => (
                  <li key={n.slice(0, 16)} className="flex gap-2">
                    <CheckCircle2 className="mt-1.5 h-5 w-5 shrink-0 text-emerald-500" aria-hidden />
                    {n}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="rounded-2xl border-s-4 border-gold bg-gold/10 p-5">
              <p className="flex items-center gap-2 text-lg font-black text-navy-900">
                <Lightbulb className="h-6 w-6 text-gold-600" aria-hidden />
                {logistics.tipTitle}
              </p>
              <p className="mt-2 leading-loose text-navy-900">{logistics.tip}</p>
            </aside>
          </div>
        </article>

        {/* 7 — why study the American board */}
        <article className="relative mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-700 p-6 text-white shadow-2xl sm:p-10">
          <div className="flex items-start gap-3">
            <Badge n={7} light />
            <Q light>{why.question}</Q>
          </div>
          <p className="mt-4 leading-loose text-blue-50">{why.intro}</p>

          <ul className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {why.reasons.map(({ icon: Icon, text }) => (
              <li key={text} className="flex gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold text-navy-950">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <p className="text-sm font-bold leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>

          <p className="mt-6 leading-loose text-blue-100">{why.note}</p>

          <div className="mt-6 rounded-2xl bg-white p-5 text-navy-900">
            <p className="text-xl font-black">{why.promisesTitle}</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {why.promises.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 rounded-xl bg-mist p-3 font-extrabold">
                  <Icon className="h-6 w-6 shrink-0 text-brand" aria-hidden />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* share */}
        <div className="mt-8 flex flex-col items-center gap-4 rounded-3xl border border-dashed border-brand/40 bg-white/70 p-6 text-center sm:flex-row sm:justify-between sm:text-start">
          <p className="text-lg font-extrabold text-navy-900">{share.title}</p>
          <ShareButton text={share.text} message={share.message} />
        </div>

        <div className="mt-10 text-center">
          <a href="#register" className="btn-gold">
            <ArrowLeft className="h-5 w-5" aria-hidden />
            شاهد المحاضرة المجانية من هنا
          </a>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Target } from "lucide-react";
import { Header } from "@/components/Header";
import { DiplomaTestimonials, DiplomaWhyImets } from "@/components/DiplomaSections";
import { ABOUT } from "@/lib/about";

export const metadata: Metadata = {
  title: "من نحن | IMETS Medical School",
  description: ABOUT.intro,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Header registerHref="/contact" />
      <main>
        <section className="relative isolate overflow-hidden bg-navy-900 py-16 text-white md:py-24">
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-l from-navy-950 via-navy-900 to-navy-700" />
          <div aria-hidden className="absolute -start-20 -top-20 -z-10 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
          <div className="container-x max-w-4xl">
            <span className="inline-block rounded-full border border-white/40 px-4 py-1 text-sm font-semibold">من نحن</span>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              عن <span className="text-gold">IMETS</span> Medical School
            </h1>
            <p className="mt-5 text-lg leading-loose text-blue-50">{ABOUT.intro}</p>
          </div>
        </section>

        <section className="py-12">
          <div className="container-x grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="section-title flex items-center gap-2">
                <Target className="h-7 w-7 text-gold-600" aria-hidden />
                {ABOUT.missionTitle}
              </h2>
              <p className="mt-4 leading-loose text-slate-700">{ABOUT.mission}</p>
              <p className="mt-6 inline-flex items-start gap-2 rounded-2xl border-s-4 border-gold bg-gold/10 p-4 font-bold leading-relaxed text-navy-900">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden />
                {ABOUT.accreditation}
              </p>
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-navy-900">{ABOUT.audienceTitle}</h2>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {ABOUT.audience.map(({ icon: Icon, label }) => (
                  <li key={label} className="card flex flex-col items-center gap-2 p-4 text-center">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-mist text-brand">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <span className="font-extrabold text-navy-900">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-mist py-12">
          <div className="container-x">
            <h2 className="section-title">{ABOUT.fieldsTitle}</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {ABOUT.fields.map(({ icon: Icon, title, text }) => (
                <li key={title} className="card p-6">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-navy-900 to-navy-700 text-gold">
                    <Icon className="h-7 w-7" aria-hidden />
                  </span>
                  <p className="mt-4 text-lg font-extrabold text-navy-900">{title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 text-xl font-extrabold text-navy-900">{ABOUT.programsTitle}</h3>
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {ABOUT.programs.map((p) => (
                <li key={p.href + p.title}>
                  <Link
                    href={p.href}
                    className="card group flex items-center justify-between gap-4 p-5 transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <span>
                      <span className="block font-extrabold text-navy-900">{p.title}</span>
                      <span className="block text-sm text-slate-600">{p.text}</span>
                    </span>
                    <ArrowLeft className="h-5 w-5 shrink-0 text-brand transition group-hover:-translate-x-1" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <DiplomaWhyImets />
        <DiplomaTestimonials />

        <section className="bg-gradient-to-l from-navy-900 to-navy-800 py-10 text-white">
          <div className="container-x flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-start">
            <p className="text-2xl font-extrabold">عندك سؤال؟ فريقنا جاهز لمساعدتك.</p>
            <Link href="/contact" className="btn-gold">
              <ArrowLeft className="h-5 w-5" aria-hidden />
              تواصل معنا
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

import { CalendarDays } from "lucide-react";
import { HIGHLIGHTS, OVERVIEW, TRUST, WHY_CARDS } from "@/lib/content";
import { VideoCard } from "./VideoCard";

export function TrustStrip() {
  return (
    <section className="bg-gradient-to-b from-white to-mist py-8" aria-label="مميزات البرنامج">
      <ul className="container-x grid grid-cols-2 gap-y-6 md:grid-cols-4 md:divide-x md:divide-x-reverse md:divide-blue-100">
        {TRUST.map(({ icon: Icon, title }) => (
          <li key={title} className="flex flex-col items-center gap-2 px-3 text-center">
            <Icon className="h-9 w-9 text-brand" strokeWidth={1.6} aria-hidden />
            <span className="text-sm font-extrabold leading-snug text-navy-900">{title}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Why() {
  return (
    <section id="why" className="bg-mist py-12">
      <div className="container-x grid items-center gap-8 md:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="section-title relative pt-3 before:absolute before:start-0 before:top-0 before:h-1 before:w-12 before:rounded before:bg-gold">
            لماذا البورد الأمريكي في مكافحة العدوى؟
          </h2>
          <p className="mt-3 max-w-xl leading-loose text-slate-700">
            برنامج احترافي متكامل يزوّدك بالمعرفة والمهارات العملية لتصميم وتطبيق برامج فعالة لمكافحة العدوى، وتحسين سلامة
            المرضى وجودة الرعاية الصحية وفقاً لأحدث الممارسات الدولية.
          </p>
          <ul className="mt-6 grid grid-cols-3 gap-3">
            {WHY_CARDS.map(({ icon: Icon, title }) => (
              <li key={title} className="card flex flex-col items-center gap-2 p-3 text-center sm:p-4">
                <Icon className="h-7 w-7 text-gold-600" strokeWidth={1.6} aria-hidden />
                <span className="text-xs font-extrabold leading-snug text-navy-900 sm:text-sm">{title}</span>
              </li>
            ))}
          </ul>
        </div>
        <VideoCard className="aspect-video w-full" />
      </div>
    </section>
  );
}

export function Highlights() {
  return (
    <section id="highlights" className="py-10">
      <div className="container-x flex flex-col gap-6 lg:flex-row lg:items-center">
        <h2 className="section-title shrink-0 border-s-4 border-gold ps-3">أبرز ما ستتعلمه</h2>
        <ul className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {HIGHLIGHTS.map(({ icon: Icon, title }) => (
            <li key={title} className="card flex flex-col items-center gap-2 p-3 text-center">
              <Icon className="h-8 w-8 text-emerald-600" strokeWidth={1.6} aria-hidden />
              <span className="text-xs font-extrabold leading-snug text-navy-900">{title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


export function Overview() {
  return (
    <section aria-labelledby="overview-title" className="pb-10">
      <div className="container-x">
        <div className="flex flex-col gap-4 rounded-2xl bg-gradient-to-l from-navy-900 to-navy-800 px-5 py-4 text-white shadow-lg md:flex-row md:items-center">
          <h2 id="overview-title" className="flex items-center gap-2 text-xl font-extrabold md:pe-6">
            <CalendarDays className="h-6 w-6" aria-hidden />
            نظرة سريعة على البرنامج
          </h2>
          <dl className="grid flex-1 grid-cols-2 gap-4 md:grid-cols-4 md:border-s md:border-white/25 md:ps-6">
            {OVERVIEW.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-2.5">
                <Icon className="h-6 w-6 shrink-0 text-blue-100" strokeWidth={1.6} aria-hidden />
                <div>
                  <dt className="text-xs font-semibold text-blue-100">{label}</dt>
                  <dd className="text-sm font-extrabold leading-tight">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}


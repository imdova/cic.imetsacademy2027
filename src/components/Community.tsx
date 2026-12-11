import { Quote, Star, Users } from "lucide-react";
import { LEADERS, TESTIMONIAL } from "@/lib/content";

function Avatar({ letter, size = "h-16 w-16" }: { letter: string; size?: string }) {
  return (
    <span
      aria-hidden
      className={`grid ${size} shrink-0 place-items-center rounded-full bg-gradient-to-br from-navy-700 to-navy-900 text-2xl font-black text-white ring-4 ring-white`}
    >
      {letter}
    </span>
  );
}

export function Testimonial() {
  return (
    <figure className="card flex items-center gap-4 bg-gradient-to-l from-white to-mist p-5">
      <Quote className="h-10 w-10 shrink-0 rotate-180 fill-gold text-gold" aria-hidden />
      <div className="flex-1">
        <blockquote className="text-sm leading-loose text-slate-700">“{TESTIMONIAL.quote}”</blockquote>
        <figcaption className="mt-2">
          <span className="block font-extrabold text-navy-900">{TESTIMONIAL.name}</span>
          <span className="block text-xs text-slate-500">{TESTIMONIAL.role}</span>
          <span className="mt-1 flex gap-0.5" role="img" aria-label="5 من 5 نجوم">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-gold text-gold" aria-hidden />
            ))}
          </span>
        </figcaption>
      </div>
      <Avatar letter="س" size="h-20 w-20" />
    </figure>
  );
}

export function Leaders() {
  return (
    <div id="leaders" className="card p-5">
      <h2 className="flex items-center gap-2 text-xl font-extrabold text-navy-900 sm:text-2xl">
        <Users className="h-7 w-7 text-gold-600" aria-hidden />
        قيادة أكاديمية متميزة
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {LEADERS.map((l) => (
          <li key={l.name} className="flex items-center gap-3 rounded-xl bg-mist p-3">
            <Avatar letter={l.initials} />
            <div>
              <p className="font-extrabold text-navy-900">{l.name}</p>
              <p className="text-xs leading-snug text-slate-600">{l.role}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CommunitySection() {
  return (
    <section className="pb-10" aria-label="آراء الخريجين والقيادة الأكاديمية">
      <div className="container-x grid gap-5 lg:grid-cols-2">
        <Leaders />
        <Testimonial />
      </div>
    </section>
  );
}

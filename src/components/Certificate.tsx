import { Award, CheckCircle2 } from "lucide-react";
import { CERT_POINTS } from "@/lib/content";
import { Logo } from "./Logo";

export function Certificate() {
  return (
    <div className="card flex flex-col gap-5 p-6 xl:flex-row xl:items-center">
      <div className="flex-1">
        <h2 className="flex items-center gap-2 text-xl font-extrabold text-navy-900 sm:text-2xl">
          <Award className="h-7 w-7 text-gold-600" aria-hidden />
          شهادتك وفرصك المهنية
        </h2>
        <ul className="mt-4 space-y-3">
          {CERT_POINTS.map((p) => (
            <li key={p} className="flex items-center gap-2 text-sm font-bold text-navy-900">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
      </div>

      <div
        className="mx-auto w-full max-w-[16rem] rotate-2 rounded-md border-[6px] border-navy-900 bg-[#fffaf0] p-1.5 shadow-xl"
        role="img"
        aria-label="شهادة American Board in Infection Control من IMETS"
      >
        <div className="flex flex-col items-center gap-1 border border-gold/70 px-3 py-5 text-center">
          <Logo className="h-8 w-auto" />
          <p className="mt-2 text-sm font-black text-navy-900" dir="ltr">American Board in</p>
          <p className="text-sm font-black text-navy-900" dir="ltr">Infection Control</p>
          <span className="my-1 h-px w-20 bg-gold" />
          <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-navy-950 shadow">
            <Award className="h-6 w-6" aria-hidden />
          </span>
        </div>
      </div>
    </div>
  );
}

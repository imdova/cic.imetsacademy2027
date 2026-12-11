import { ArrowLeft, ShieldCheck } from "lucide-react";

export function FinalCta() {
  return (
    <section className="mt-4 bg-gradient-to-l from-navy-900 to-navy-800 py-8 text-white">
      <div className="container-x flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-start">
        <div className="flex items-center gap-5">
          <ShieldCheck className="hidden h-16 w-16 shrink-0 text-blue-100 sm:block" strokeWidth={1.2} aria-hidden />
          <p className="border-white/25 text-2xl font-extrabold leading-snug sm:border-s sm:ps-5 sm:text-3xl">
            كن جزءًا من نخبة المتخصصين
            <span className="block">في مكافحة العدوى وسلامة المرضى</span>
          </p>
        </div>
        <a href="#register" className="btn-gold shrink-0">
          <ArrowLeft className="h-5 w-5" aria-hidden />
          سجّل الآن
        </a>
      </div>
    </section>
  );
}

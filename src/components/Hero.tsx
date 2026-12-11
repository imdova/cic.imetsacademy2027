import { ArrowLeft, Play } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-navy-900 text-white">
      {/* Photo sits at the physical left; the gradient fades it into navy toward the text (right in RTL). */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-cover bg-left"
        style={{ backgroundImage: "url(/images/hero.webp)" }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-900/90 via-navy-900/85 to-navy-900/95 md:bg-gradient-to-l md:from-navy-900 md:via-navy-900/90 md:to-transparent"
      />

      <div className="container-x grid min-h-[440px] items-center py-14 md:grid-cols-2 md:py-20">
        <div>
          <span className="inline-block rounded-full border border-white/50 px-4 py-1 text-sm font-semibold">
            برنامج البورد الأمريكي
          </span>
          <h1 className="mt-4 text-4xl font-black leading-[1.25] sm:text-5xl">
            البورد الأمريكي في
            <span className="block text-gold">مكافحة العدوى</span>
          </h1>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-blue-50">
            تأهيل احترافي وفق المعايير الدولية للوقاية من العدوى ومكافحتها في المنشآت الصحية.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#register" className="btn-gold">
              <ArrowLeft className="h-5 w-5" aria-hidden />
              سجّل الآن
            </a>
            <a
              href="#why"
              className="inline-flex items-center gap-2 rounded-full border border-white/70 px-6 py-3 font-bold transition hover:bg-white/10"
            >
              شاهد الفيديو التعريفي
              <Play className="h-4 w-4 fill-white" aria-hidden />
            </a>
          </div>
        </div>
      </div>

      <svg aria-hidden viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-6 w-full text-gold sm:h-9">
        <path fill="currentColor" d="M0 40V22C240 -6 480 6 720 22s560 22 720 -6V40z" />
      </svg>
    </section>
  );
}

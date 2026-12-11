import type { Metadata } from "next";
import { Clock, Headset, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { Header } from "@/components/Header";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppIcon } from "@/components/Icons";
import { SITE, whatsappLink } from "@/lib/content";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/diploma";

export const metadata: Metadata = {
  title: "تواصل معنا | IMETS Medical School",
  description: "تواصل مع فريق IMETS Medical School عبر الهاتف أو واتساب أو أرسل لنا رسالة.",
  alternates: { canonical: "/contact" },
};

type Card = { icon: LucideIcon | typeof WhatsAppIcon; title: string; value: string; href?: string; ltr?: boolean; external?: boolean };

export default function ContactPage() {
  const cards: Card[] = [
    { icon: Phone, title: "اتصل بنا", value: PHONE_DISPLAY, href: PHONE_HREF, ltr: true },
    { icon: WhatsAppIcon, title: "واتساب", value: "تحدث معنا مباشرة", href: whatsappLink, external: true },
    ...(SITE.email ? [{ icon: Mail, title: "البريد الإلكتروني", value: SITE.email, href: `mailto:${SITE.email}`, ltr: true }] : []),
    ...(SITE.address ? [{ icon: MapPin, title: "العنوان", value: SITE.address }] : []),
    ...(SITE.workingHours ? [{ icon: Clock, title: "مواعيد العمل", value: SITE.workingHours }] : []),
  ];

  return (
    <>
      <Header registerHref="#form" />
      <main>
        <section className="relative isolate overflow-hidden bg-navy-900 py-14 text-white md:py-20">
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-l from-navy-950 via-navy-900 to-navy-700" />
          <div className="container-x max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-1 text-sm font-semibold">
              <Headset className="h-4 w-4 text-gold" aria-hidden />
              دعم فني 24/7
            </span>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              تواصل <span className="text-gold">معنا</span>
            </h1>
            <p className="mt-4 text-lg leading-loose text-blue-50">
              نقدم الدعم لعملائنا على مدار الأسبوع للمساعدة على اختيار البرامج التدريبية المناسبة لك.
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="container-x grid gap-8 lg:grid-cols-[2fr_3fr]">
            <ul className="grid content-start gap-4" aria-label="وسائل التواصل">
              {cards.map(({ icon: Icon, title, value, href, ltr, external }) => {
                const body = (
                  <>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-navy-900 to-navy-700 text-gold">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-slate-500">{title}</span>
                      <span className="block font-extrabold text-navy-900" dir={ltr ? "ltr" : undefined}>
                        {value}
                      </span>
                    </span>
                  </>
                );
                return (
                  <li key={title}>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="card flex items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:shadow-xl"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="card flex items-center gap-4 p-4">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div id="form">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

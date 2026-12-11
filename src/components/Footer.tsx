import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./Icons";
import { SITE, whatsappLink } from "@/lib/content";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/diploma";

const LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/diploma-infection-control", label: "دبلومة مكافحة العدوى" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل معنا" },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-navy-950 text-blue-100">
      <div className="container-x grid gap-8 py-10 md:grid-cols-3">
        <div>
          <span className="inline-block rounded-xl bg-white p-2">
            <Logo className="h-10 w-auto" />
          </span>
          <p className="mt-3 text-sm leading-relaxed">أول وأكبر مركز تدريب متخصص في مجال الرعاية الصحية.</p>
        </div>
        <nav aria-label="روابط التذييل">
          <p className="font-extrabold text-white">روابط سريعة</p>
          <ul className="mt-3 space-y-2 text-sm">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-extrabold text-white">تواصل معنا</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={PHONE_HREF} className="inline-flex items-center gap-2 hover:text-gold">
                <Phone className="h-4 w-4" aria-hidden />
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
            </li>
            <li>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold">
                <WhatsAppIcon className="h-4 w-4" />
                واتساب
              </a>
            </li>
            {SITE.email && (
              <li>
                <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 hover:text-gold">
                  <Mail className="h-4 w-4" aria-hidden />
                  <span dir="ltr">{SITE.email}</span>
                </a>
              </li>
            )}
            {SITE.address && (
              <li className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" aria-hidden />
                {SITE.address}
              </li>
            )}
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-blue-200">
        © IMETS Medical School. جميع الحقوق محفوظة.
      </p>
    </footer>
  );
}

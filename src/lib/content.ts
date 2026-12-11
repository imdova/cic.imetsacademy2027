import {
  Award,
  BadgeCheck,
  Biohazard,
  CalendarDays,
  ClipboardList,
  Hand,
  Layers,
  Monitor,
  Settings,
  ShieldCheck,
  ShieldPlus,
  Star,
  TrendingUp,
  Users,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

/** Set these in `.env.local` – see `.env.example`. */
export const SITE = {
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "201000000000",
  introVideoUrl: process.env.NEXT_PUBLIC_INTRO_VIDEO_URL ?? "",
  videoDuration: "2:45",
};

export const whatsappLink = `https://wa.me/${SITE.whatsapp}`;

export const NAV = [
  { label: "البرامج والدبلومات", href: "#highlights", dropdown: true },
  { label: "للمهنيين الصحيين", href: "#why" },
  { label: "عن IMETS", href: "#leaders" },
];

export type Item = { icon: LucideIcon; title: string };

export const TRUST: Item[] = [
  { icon: ShieldCheck, title: "معايير علمية لمنع ومكافحة العدوى" },
  { icon: Settings, title: "تطبيق عملي في بيئة الرعاية الصحية" },
  { icon: UsersRound, title: "بقيادة خبراء في مكافحة العدوى" },
  { icon: BadgeCheck, title: "شهادة معتمدة من IMETS" },
];

export const WHY_CARDS: Item[] = [
  { icon: Star, title: "محتوى علمي وتطبيقي" },
  { icon: Layers, title: "دراسات حالة من الواقع" },
  { icon: Users, title: "جاهز لاحتياجات المنشآت الصحية" },
];

export const HIGHLIGHTS: Item[] = [
  { icon: ShieldCheck, title: "أساسيات مكافحة العدوى" },
  { icon: Biohazard, title: "مراقبة العدوى" },
  { icon: Hand, title: "منع انتقال العدوى" },
  { icon: ShieldPlus, title: "السلامة المهنية والوقاية" },
  { icon: ClipboardList, title: "إدارة الأوبئة والتفشيات" },
  { icon: TrendingUp, title: "تحسين الجودة وسلامة المرضى" },
];

export const OVERVIEW = [
  { icon: CalendarDays, label: "المدة", value: "6 أشهر" },
  { icon: Monitor, label: "نمط التعلم", value: "محاضرات مباشرة (Zoom)" },
  { icon: Layers, label: "أسلوب التعلم", value: "تفاعلي وعملي" },
  { icon: Award, label: "الشهادة", value: "شهادة احترافية من IMETS" },
];

export const CERT_POINTS = [
  "شهادة احترافية معتمدة من IMETS",
  "تعزيز فرصك الوظيفية والترقي",
  "تأهيل لإدارة برامج مكافحة العدوى",
  "تطوير مهارات الجودة وسلامة المرضى",
];

export const LEADERS = [
  { name: "د. نهى الدلشا", role: "خبير في الوقاية من العدوى ومكافحتها", initials: "ن" },
  { name: "د. أحمد سامي", role: "استشاري مكافحة العدوى وسلامة المرضى", initials: "أ" },
];

export const TESTIMONIAL = {
  quote:
    "برنامج مميز وعملي جداً. ساعدني في تطوير نظام مكافحة العدوى في المستشفى الذي أعمل به.",
  name: "د. سارة محمد",
  role: "أخصائي مكافحة عدوى",
};

export const SPECIALTIES = [
  { value: "doctor", label: "طبيب" },
  { value: "dentistry", label: "طب الأسنان" },
  { value: "pharmacy", label: "صيدلة" },
  { value: "nursing", label: "تمريض" },
  { value: "allied-health", label: "العلوم الصحية المساعدة" },
  { value: "others", label: "أخرى" },
];

/** Free lecture link shown after registration. Set in `.env.local`. */
export const FREE_LECTURE_URL = process.env.NEXT_PUBLIC_FREE_LECTURE_URL ?? "";

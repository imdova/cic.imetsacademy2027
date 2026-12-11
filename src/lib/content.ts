import {
  Activity,
  Award,
  FlaskConical,
  HeartPulse,
  PawPrint,
  Pill,
  Smile,
  Stethoscope,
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
  { label: "عن شهادة CBIC", href: "#cbic" },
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

export const CBIC = {
  title: "كل ما تريد معرفته عن شهادة CBIC",
  intro: {
    question: "ما هي شهادة البورد الأمريكي في مكافحة العدوى (CBIC)؟",
    body: [
      "هي أحد المؤهلات العالمية التي تؤهل حاملها للعمل في مجال مكافحة العدوى، وأحد المتطلبات الرئيسية التي تشترطها معايير هيئة اعتماد المستشفيات الأمريكية JCI — أكبر هيئة لاعتماد المستشفيات في العالم — للاعتراف بك كأخصائي مكافحة عدوى.",
      "السبب أنها لا تُمنح من جامعة، وإنما تمنحها هيئة أمريكية متخصصة في مجال مكافحة العدوى، وتُعتبر بلا شك الأقوى في هذا المجال. لذا تُطلب هذه الشهادة بالاسم في سوق العمل كمؤهل للتوظيف في وظيفة أخصائي مكافحة عدوى في كل المنشآت الصحية.",
    ],
    facts: [
      { big: "JCI", small: "شرط رئيسي في معايير الاعتماد" },
      { big: "هيئة أمريكية", small: "متخصصة في مكافحة العدوى" },
      { big: "بالاسم", small: "مطلوبة في سوق العمل" },
    ],
  },
  eligible: {
    question: "من له الحق في دخول امتحان CBIC؟",
    body: "البورد موجّه للعاملين في القطاع الطبي، لتطوّر حياتك المادية والمهنية بحصولك على أقوى شهادة دولية معترف بها ومتخصصة في مجال مكافحة العدوى.",
    professions: [
      { icon: Stethoscope, label: "الأطباء البشريون" },
      { icon: Smile, label: "أطباء الأسنان" },
      { icon: PawPrint, label: "الأطباء البيطريون" },
      { icon: Activity, label: "أخصائيو العلاج الطبيعي" },
      { icon: Pill, label: "الصيادلة" },
      { icon: FlaskConical, label: "الكيميائيون" },
      { icon: HeartPulse, label: "خريجو كلية التمريض" },
    ],
  },
  requirements: {
    question: "هل يشترط وجود شهادة خبرة للتقديم لامتحان CBIC؟",
    body: "لا يشترط شهادات خبرة أو ما شابه ذلك. الشرط الوحيد لدخول الامتحان أن تكون قد ذاكرت جيداً 😊 — وليس له متطلبات أكاديمية أخرى. يمكن لأي شخص التسجيل في امتحان البورد دون أي قيود أو اشتراطات.",
    points: ["لا شهادة خبرة مطلوبة", "لا متطلبات أكاديمية إضافية", "التسجيل متاح لأي شخص"],
  },
  exam: {
    question: "امتحان CBIC عبارة عن إيه؟",
    body: "الامتحان أسئلة اختيار من متعدد، ويتكوّن من ثلاثة أجزاء:",
    steps: [
      { title: "استرجاع المعلومات", text: "أسئلة تقيس ما ذاكرته من معلومات." },
      { title: "تحليل المواقف", text: "كيف تحلل المواقف المختلفة التي قد تقابلها في العمل." },
      { title: "التطبيق العملي", text: "تطبيق ما تعلمته على مواقف عملية." },
    ],
    outro:
      "النجاح في الامتحان يضع أولى خطواتك على طريق إيجاد فرصة عمل مناسبة، خاصة لو لم تكن تملك خبرة. وإن كنت تعمل في نفس المجال فهو يدعم معلوماتك وأدواتك التي تساعدك على التطبيق والتنمية في هذا المجال.",
  },
  hard: {
    question: "هل شهادة البورد صعبة؟",
    body: [
      "السؤال ده بيتسأل كتير، والإجابة مش واحدة؛ في ناس بتشوفها صعبة وناس تانية بتشوفها غير كده، خصوصاً الناس اللي كمّلت واهتمّت وذاكرت. لكن اللي الناس اتفقت عليه إن الاهتمام والتركيز ليهم دور مهم جداً.",
      "أكيد هتقابلك صعوبات زي الملل، لكن تقدر تتغلب عليها ببساطة، لأن الملل بيتحل مع الوقت والممارسة، وكل يوم بتتعلم مصطلحات جديدة. اسأل نفسك: هبقى عامل إزاي بعد ما أخلّص دراستي للشهادة؟ وإيه العائد اللي هيعود عليّا؟ وشوف نفسك من غيرها.",
    ],
    tipsTitle: "مفاتيح النجاح",
    tips: [
      "حضور المحاضرات",
      "تخصيص وقت يومي للمذاكرة حتى لو بسيط",
      "الالتزام بالاستمرارية",
      "عدم اللجوء للأعذار",
      "تحديد هدفك والتركيز عليه",
    ],
    closing: "كلنا فاكرين إن طريق النجاح خط مستقيم، لكن في الحقيقة بتواجهنا صعوبات نقدر نتغلب عليها فقط بتحديد هدفنا.",
  },
};

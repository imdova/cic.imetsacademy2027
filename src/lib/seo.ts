import type { Metadata } from "next";

/** Canonical production origin. Change here if the site is served from another domain. */
export const SITE_URL = "https://cic.imetsacademy.com";
export const SITE_NAME = "IMETS Medical School";
export const OG_IMAGE = {
  url: "/images/og.jpg",
  width: 1200,
  height: 630,
  alt: "IMETS Medical School – البورد الأمريكي في مكافحة العدوى",
};

type PageSeo = {
  title: string;
  description: string;
  keywords: readonly string[];
  /** Path starting with "/" */
  path: string;
};

export function buildMetadata({ title, description, keywords, path }: PageSeo): Metadata {
  return {
    title,
    description,
    keywords: [...keywords],
    alternates: { canonical: path },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: {
      type: "website",
      locale: "ar_AR",
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export const PAGES = {
  home: {
    path: "/",
    title: "البورد الأمريكي في مكافحة العدوى CBIC | IMETS",
    description:
      "تأهّل لشهادة البورد الأمريكي في مكافحة العدوى CBIC: محاضرات مباشرة لمدة 6 أشهر وشهادة معتمدة من IMETS. سجّل الآن واحصل على محاضرة مجانية.",
    keywords: [
      "البورد الأمريكي في مكافحة العدوى",
      "شهادة CBIC",
      "اختبار CBIC",
      "أخصائي مكافحة عدوى",
      "دورة مكافحة العدوى",
      "الوقاية من العدوى ومكافحتها",
      "سلامة المرضى",
      "معايير JCI",
      "American Board in Infection Control",
      "CBIC certification",
      "infection prevention and control",
      "IMETS Medical School",
    ],
  },
  diploma: {
    path: "/diploma-infection-control",
    title: "دبلوم مكافحة العدوى – 80 ساعة أونلاين | IMETS Medical School",
    description:
      "دبلوم مكافحة العدوى باعتماد المعهد الأمريكي في جودة الرعاية الصحية: 18 محاضرة، 80 ساعة أونلاين بالعربية والإنجليزية، و8 Modules.",
    keywords: [
      "دبلوم مكافحة العدوى",
      "دبلومة مكافحة العدوى",
      "دورة مكافحة العدوى أونلاين",
      "تدريب مكافحة العدوى",
      "برنامج الوقاية من العدوى",
      "جودة الرعاية الصحية",
      "اعتماد المستشفيات",
      "infection control diploma",
      "infection prevention course",
      "IMETS Academy",
    ],
  },
  about: {
    path: "/about",
    title: "من نحن | IMETS Medical School",
    description:
      "IMETS Medical School: أول وأكبر مركز تدريب متخصص في الرعاية الصحية للأطباء والصيادلة والتمريض والفنيين في الجودة ومكافحة العدوى.",
    keywords: [
      "IMETS Medical School",
      "أيمتس أكاديمي",
      "مركز تدريب الرعاية الصحية",
      "تدريب الأطباء والصيادلة والتمريض",
      "جودة الرعاية الصحية",
      "إدارة المستشفيات",
      "من نحن",
    ],
  },
  contact: {
    path: "/contact",
    title: "تواصل معنا | IMETS Medical School",
    description:
      "تواصل مع فريق IMETS عبر الهاتف أو واتساب أو أرسل رسالة، وسنساعدك في اختيار البرنامج المناسب: البورد الأمريكي أو دبلوم مكافحة العدوى.",
    keywords: ["تواصل معنا", "IMETS Medical School", "اتصل بنا", "واتساب IMETS", "التسجيل في دبلوم مكافحة العدوى"],
  },
} as const;

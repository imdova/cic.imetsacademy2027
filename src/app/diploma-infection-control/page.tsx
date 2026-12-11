import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { PAGES, SITE_NAME, SITE_URL, buildMetadata } from "@/lib/seo";
import { RegisterForm } from "@/components/RegisterForm";
import {
  DiplomaAbout,
  DiplomaBenefits,
  DiplomaCurriculum,
  DiplomaFinalCta,
  DiplomaHero,
  DiplomaOverview,
  DiplomaRelated,
  DiplomaStats,
  DiplomaTestimonials,
  DiplomaVideoCta,
  DiplomaWhyImets,
  DiplomaWho,
} from "@/components/DiplomaSections";

export const metadata: Metadata = buildMetadata(PAGES.diploma);

export default function DiplomaPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: "دبلوم مكافحة العدوى",
          description: PAGES.diploma.description,
          url: `${SITE_URL}${PAGES.diploma.path}`,
          inLanguage: ["ar", "en"],
          educationalLevel: "Professional",
          provider: { "@type": "EducationalOrganization", name: SITE_NAME, url: SITE_URL },
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "online",
            courseWorkload: "PT80H",
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "الرئيسية", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "دبلوم مكافحة العدوى", item: `${SITE_URL}${PAGES.diploma.path}` },
          ],
        }}
      />
      <Header registerHref="#register" />
      <main>
        <DiplomaHero />
        <DiplomaStats />
        <DiplomaOverview />
        <DiplomaWho />
        <DiplomaBenefits />
        <DiplomaVideoCta />
        <DiplomaCurriculum />
        <section className="bg-mist py-12" aria-label="التسجيل">
          <div className="container-x max-w-2xl">
            <RegisterForm
              title="لمعلومات أكثر عن الدبلوم، سجّل بياناتك"
              submitLabel="اشترك الآن مجاناً"
              successText="تم استلام بياناتك."
              showLectureLink={false}
              program="diploma-ic"
            />
          </div>
        </section>
        <DiplomaRelated />
        <DiplomaWhyImets />
        <DiplomaAbout />
        <DiplomaTestimonials />
        <DiplomaFinalCta />
      </main>
    </>
  );
}

import type { Metadata } from "next";
import { Header } from "@/components/Header";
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

export const metadata: Metadata = {
  title: "دبلوم مكافحة العدوى | IMETS Academy",
  description:
    "دبلوم مكافحة العدوى بإعتماد المعهد الأمريكي في جودة الرعاية الصحية وإدارة المستشفيات — 18 محاضرة، 80 ساعة، أونلاين بالعربية والإنجليزية.",
  alternates: { canonical: "/diploma-infection-control" },
};

export default function DiplomaPage() {
  return (
    <>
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

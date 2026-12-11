import { JsonLd } from "@/components/JsonLd";
import { CBIC } from "@/lib/content";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Highlights, Overview, TrustStrip, Why } from "@/components/Sections";
import { CommunitySection } from "@/components/Community";
import { RegisterForm } from "@/components/RegisterForm";
import { Certificate } from "@/components/Certificate";
import { CbicSection } from "@/components/Cbic";
import { FinalCta } from "@/components/FinalCta";

const faq = [
  [CBIC.intro.question, CBIC.intro.body.join(" ")],
  [CBIC.eligible.question, CBIC.eligible.body],
  [CBIC.requirements.question, CBIC.requirements.body],
  [CBIC.exam.question, `${CBIC.exam.body} ${CBIC.exam.steps.map((s) => s.title).join("، ")}. ${CBIC.exam.outro}`],
  [CBIC.hard.question, CBIC.hard.body.join(" ")],
  [CBIC.logistics.question, CBIC.logistics.notes.join(" ")],
  [CBIC.why.question, `${CBIC.why.intro} ${CBIC.why.reasons.map((r) => r.text).join(" ")}`],
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }}
      />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Why />
        <Highlights />
        <Overview />
        <CbicSection />
        <CommunitySection />
        <section className="pb-6" aria-label="التسجيل والشهادة">
          <div className="container-x grid gap-5 lg:grid-cols-2">
            <Certificate />
            <RegisterForm />
          </div>
        </section>
        <FinalCta />
      </main>
    </>
  );
}

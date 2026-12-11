import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Highlights, Overview, TrustStrip, Why } from "@/components/Sections";
import { CommunitySection } from "@/components/Community";
import { RegisterForm } from "@/components/RegisterForm";
import { Certificate } from "@/components/Certificate";
import { CbicSection } from "@/components/Cbic";
import { FinalCta } from "@/components/FinalCta";

export default function Home() {
  return (
    <>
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

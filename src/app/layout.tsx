import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cairo";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { PAGES, SITE_NAME, SITE_URL, buildMetadata } from "@/lib/seo";
import { PHONE_E164 } from "@/lib/diploma";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "education",
  formatDetection: { telephone: true, email: true, address: false },
  ...buildMetadata(PAGES.home),
};

export const viewport: Viewport = {
  themeColor: "#0a2a7a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            name: SITE_NAME,
            alternateName: ["IMETS", "أيمتس أكاديمي"],
            url: SITE_URL,
            logo: `${SITE_URL}/images/logo.png`,
            image: `${SITE_URL}/images/og.jpg`,
            description: "أول وأكبر مركز تدريب متخصص في مجال الرعاية الصحية.",
            telephone: PHONE_E164,
            email: "info@imetsacademy.com",
            address: { "@type": "PostalAddress", addressLocality: "مدينة نصر، القاهرة", addressCountry: "EG" },
            contactPoint: [{ "@type": "ContactPoint", telephone: PHONE_E164, contactType: "customer support", availableLanguage: ["ar", "en"] }],
          }}
        />
        <Footer />
      </body>
    </html>
  );
}

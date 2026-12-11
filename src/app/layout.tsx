import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cairo";
import "./globals.css";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "البورد الأمريكي في مكافحة العدوى | IMETS Medical School",
  description:
    "برنامج احترافي متكامل لتأهيلك وفق المعايير الدولية للوقاية من العدوى ومكافحتها في المنشآت الصحية، بشهادة معتمدة من IMETS Medical School.",
  openGraph: {
    title: "البورد الأمريكي في مكافحة العدوى",
    description:
      "تأهيل احترافي وفق المعايير الدولية للوقاية من العدوى ومكافحتها في المنشآت الصحية.",
    locale: "ar_AR",
    type: "website",
    images: ["/images/hero.webp"],
  },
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
        <Footer />
      </body>
    </html>
  );
}

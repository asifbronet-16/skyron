import { Poppins, Orbitron } from "next/font/google";
import Script from "next/script";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/constants/site";
import { siteGraph } from "@/lib/schema";
import "./globals.css";
import { SiPhonepe, SiWhatsapp } from "@icons-pack/react-simple-icons";
import { PhoneCallIcon, PhoneIcon } from "lucide-react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-orbitron",
});

// Pages set their own full titles (e.g. "Blogs — Skyron"), so there's no
// title template here — it would double the brand up.
//
// No canonical, openGraph or twitter here on purpose: metadata merges
// shallowly, so every page that didn't set them would inherit the home
// page's. Each page builds its own with pageMetadata() (lib/metadata.ts).
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
};

// Google Analytics 4. Production only, so local dev traffic stays out of the reports.
const GA_MEASUREMENT_ID = "G-BX89E4FXS6";
const LOAD_ANALYTICS = process.env.NODE_ENV === "production";

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`relative ${poppins.variable} ${orbitron.variable} bg-[#08060f] font-sans antialiased`}
      >
        {children}
        <div className="fixed bottom-20 right-7 lg:bottom-10 lg:right-10 flex flex-col items-center justify-center gap-3 z-500">
          <a
            href="tel:+971508742345"
            aria-label="Call us"
            className="flex items-center justify-center h-10 w-10  lg:h-14 lg:w-14 rounded-full
            bg-linear-to-r from-violet-600 via-blue-500 to-cyan-400
            text-white shadow-lg transition-all duration-300
            hover:scale-110 hover:shadow-xl cursor-pointer"
          >
            <PhoneIcon className="h-5 w-5 lg:h-6 lg:w-6" />
          </a>

          <a
            href="https://wa.me/971508742345"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp us"
            className="flex items-center justify-center h-10 w-10  lg:h-14 lg:w-14 rounded-full
            bg-linear-to-r from-[#25D366] via-[#128C7E] to-[#075E54]
           text-white shadow-lg transition-all duration-300
            hover:scale-110 hover:shadow-xl cursor-pointer"
          >
            <SiWhatsapp className="h-5 w-5 lg:h-6 lg:w-6" />
          </a>

        </div>



        {/* Organization, Dubai studio and WebSite, tying the site, the office and
            the social profiles to one entity (lib/schema.ts). */}
        <JsonLd data={siteGraph()} />

        {LOAD_ANALYTICS && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');`}
            </Script>
            <AnalyticsEvents />
          </>
        )}
      </body>
    </html>
  );
}

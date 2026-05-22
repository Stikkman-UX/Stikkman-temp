import type { Metadata } from "next";
import { Aleo, Roboto, League_Spartan, Poppins } from "next/font/google";
import "./globals.css";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import LenisProvider from "./Components/Lenis/LenisProvider";
import ScrollToTop from "./Components/scrolltotop";
import { LoadingScreen } from "./loader";

const AleoFont = Aleo({
  variable: "--font-aleo",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

// const PoppinsFont = Poppins({
//   variable: "--font-poppins",
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
//   subsets: ["latin"],
// });

const RobotoFont = Roboto({
  variable: "--font-roboto",
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

const LeagueFont = League_Spartan({
  variable: "--font-spartan",
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
  title: "A Global UI UX Agency | Stikkman UX",
  description:
    "A Global UI UX Agency. Stikkman UX integrates behavioral psychology to create meaningful, inclusive and intuitive digital experience. 100M+ Lives Touched.",
  authors: [
    {
      name: "Vatsal Patel",
      url: "https://www.linkedin.com/in/vatsalpatelux/",
    },
  ],
  openGraph: {
    title: "A Global UI UX Agency | Stikkman UX",
    description:
      "A Global UI UX Agency. Stikkman UX integrates behavioral psychology to create meaningful, inclusive and intuitive digital experience. 100M+ Lives Touched.",
    url: "https://stikkmanux.com",
    type: "website",
    images: [
      {
        url: "https://www.stikkmanux.com/og-preview.png",
        width: 1200,
        height: 630,
        alt: "Stikkman UX Open Graph Preview",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* ✅ Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-KZRGKZJL');`,
          }}
        />

        {/* ✅ Google Analytics (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-GLWB8H726R"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-GLWB8H726R');
            `,
          }}
        />
      </head>
      <body
        className={`${AleoFont.variable} ${RobotoFont.variable} ${LeagueFont.variable} font-cabinet-normal antialiased`}
      >
        {/* ✅ Google Tag Manager (noscript fallback) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KZRGKZJL"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        {/* App Content */}
        {/* <LenisProvider /> */}
        <LoadingScreen />
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}

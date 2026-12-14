import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import "./theme.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import PageTransition from "./components/PageTransition";

// White browser chrome (iOS status-bar area, Android address bar) so the
// fixed white nav runs to the top of the screen with no strip above it.
export const viewport: Viewport = {
  themeColor: "#FEFEFE",
  colorScheme: "light",
  viewportFit: "cover",
};

// JetBrains Mono, self-hosted (SIL Open Font License). Exposed as --font-mono
// and picked up by the --mono variable in globals.css.
const mono = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Calgary SEO Specialist | Professional Services | Scale SEO",
  description:
    "Bespoke SEO architecture & Google Ads management for accounting firms, legal practices, and professional services in Calgary & across Canada. Book a strategy call to get started.",
  metadataBase: new URL("https://scaleseo.co"),
  // Favicons at stable root URLs (no hashed query strings) for Google Search:
  // 48px ICO + 192px PNG (both multiples of 48) and the Apple touch icon.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  // Fallback only: every page sets its own share tags through withShare()
  // (src/lib/share.ts). No url here, so a page never claims the homepage URL.
  openGraph: {
    title: "Scale SEO",
    description:
      "SEO, website development and Google Ads for accounting firms and professional service businesses across Canada.",
    siteName: "Scale SEO",
    locale: "en_CA",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Scale SEO — SEO for accounting firms and professional services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Scale SEO",
    description:
      "SEO, website development and Google Ads for accounting firms and professional service businesses across Canada.",
    images: ["/og-image.jpg"],
  },
};

// Global site-wide schema, rendered on every page. Organization, founder
// (Person) and WebSite are linked by @id so page-level schema can reference
// them (e.g. { "@id": "https://scaleseo.co/#organization" }).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://scaleseo.co/#organization",
      "name": "Scale SEO",
      "url": "https://scaleseo.co/",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://scaleseo.co/#logo",
        "url": "https://scaleseo.co/brand/scaleseo-logo.png",
        "contentUrl": "https://scaleseo.co/brand/scaleseo-logo.png",
        "width": 512,
        "height": 512,
        "caption": "Scale SEO"
      },
      "image": {
        "@id": "https://scaleseo.co/#logo"
      },
      "description": "Scale SEO is an independent SEO consultancy based in Calgary, Alberta, specializing in search engine optimization for accounting firms and professional service businesses. Founded in 2025 by Corbin Jensen, we provide SEO, Google Ads management, website development, technical SEO audits, and AI search optimization. We work with businesses across Canada and with select international clients, with experience across accounting, consulting, construction, and other service industries.",
      "foundingDate": "2025",
      "founder": {
        "@id": "https://scaleseo.co/corbin-jensen#person"
      },
      "email": "team@scaleseo.co",
      "telephone": "+1-403-875-1110",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Calgary",
        "addressRegion": "AB",
        "addressCountry": "CA"
      },
      "areaServed": [
        {
          "@type": "Country",
          "name": "Canada"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Alberta"
        },
        {
          "@type": "City",
          "name": "Calgary"
        }
      ],
      "sameAs": [
        "https://www.linkedin.com/company/scale-seo/",
        "https://maps.app.goo.gl/FYWSaQ3p81VFnNcc7",
        "https://clutch.co/profile/scale-seo",
        "https://www.designrush.com/agency/profile/scale-seo",
        "https://www.yelp.ca/biz/scale-seo-calgary",
        "https://agencies.semrush.com/scale-seo/",
        "https://www.trustindex.io/reviews/scaleseo.co"
      ]
    },
    {
      "@type": "Person",
      "@id": "https://scaleseo.co/corbin-jensen#person",
      "name": "Corbin Jensen",
      "url": "https://scaleseo.co/corbin-jensen",
      "jobTitle": "Founder & SEO Specialist",
      "image": "https://scaleseo.co/images/corbin-portrait.webp",
      "description": "Corbin Jensen is an SEO specialist and the founder of Scale SEO, based in Calgary, Alberta. He works directly with clients on technical SEO, website development, content strategy, local SEO and structured data, with a focus on accounting firms and professional service businesses.",
      "worksFor": {
        "@id": "https://scaleseo.co/#organization"
      },
      "workLocation": {
        "@type": "Place",
        "name": "Calgary, Alberta, Canada"
      },
      "knowsAbout": [
        "Search Engine Optimization",
        "Technical SEO",
        "On-Page SEO",
        "Local SEO",
        "SEO Content Strategy",
        "Website Architecture",
        "Website Development",
        "Internal Linking",
        "Structured Data",
        "SEO Audits",
        "Professional Services SEO",
        "SEO for Accounting Firms"
      ],
      "mainEntityOfPage": {
        "@id": "https://scaleseo.co/corbin-jensen#profilepage"
      },
      "sameAs": [
        "https://www.linkedin.com/in/corbin-jensen-seo/"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://scaleseo.co/#website",
      "url": "https://scaleseo.co/",
      "name": "Scale SEO",
      "publisher": {
        "@id": "https://scaleseo.co/#organization"
      },
      "inLanguage": "en-CA"
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={mono.variable}>
      <head>
        {/* Google Tag Manager */}
        <Script id="gtm-head" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-TM8NF7DJ');
          `}
        </Script>
        {/* End Google Tag Manager */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TM8NF7DJ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {/* Google tag (gtag.js) — Google Ads conversion tracking, loads on every page */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18236022589"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18236022589');
          `}
        </Script>
        <PageTransition />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}

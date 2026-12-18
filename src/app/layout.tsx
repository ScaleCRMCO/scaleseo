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
      "@type": "Organization",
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
      "description": "Scale SEO is an independent digital marketing agency and SEO consultancy founded in Calgary, Alberta, Canada, in 2025 by Corbin Jensen. The company specializes in search engine optimization, website design and development, Google Ads management, SEO audits, digital marketing consulting, and AI search optimization for accounting firms, professional service providers, and established B2B businesses. Every engagement is managed directly by the founder, serving businesses across Canada and internationally.",
      "disambiguatingDescription": "An independent, founder-led Canadian search marketing consultancy specializing in SEO and digital marketing for accounting firms and professional service businesses.",
      "foundingDate": "2025",
      "foundingLocation": {
        "@type": "Place",
        "name": "Calgary, Alberta, Canada"
      },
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
          "@type": "City",
          "name": "Calgary"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Alberta"
        },
        {
          "@type": "Country",
          "name": "Canada"
        },
        {
          "@type": "Country",
          "name": "Australia"
        },
        {
          "@type": "Country",
          "name": "United States"
        }
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "Business enquiries",
        "telephone": "+1-403-875-1110",
        "email": "team@scaleseo.co",
        "url": "https://scaleseo.co/contact",
        "availableLanguage": "English"
      },
      "mainEntityOfPage": {
        "@id": "https://scaleseo.co/business-information#webpage"
      },
      "knowsAbout": [
        "Search Engine Optimization",
        "Digital Marketing",
        "Technical SEO",
        "Local SEO",
        "National SEO",
        "Google Business Profile Optimization",
        "Content Marketing",
        "Website Design and Development",
        "Google Ads Management",
        "AI Search Optimization",
        "Generative Engine Optimization",
        "Accounting Firm Marketing",
        "Professional Services Marketing",
        "B2B Digital Marketing"
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "@id": "https://scaleseo.co/#service-catalog",
        "name": "Scale SEO Digital Marketing Services",
        "url": "https://scaleseo.co/services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "@id": "https://scaleseo.co/services/seo#service",
              "name": "Search Engine Optimization (SEO)",
              "serviceType": "Ongoing SEO Management",
              "url": "https://scaleseo.co/services/seo",
              "provider": {
                "@id": "https://scaleseo.co/#organization"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Local SEO",
              "serviceType": "Local Search Engine Optimization",
              "url": "https://scaleseo.co/services/seo",
              "provider": {
                "@id": "https://scaleseo.co/#organization"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "@id": "https://scaleseo.co/services/national-seo#service",
              "name": "National SEO",
              "serviceType": "National Search Engine Optimization",
              "url": "https://scaleseo.co/services/national-seo",
              "provider": {
                "@id": "https://scaleseo.co/#organization"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "@id": "https://scaleseo.co/services/seo-audits#service",
              "name": "SEO Audits",
              "serviceType": "Technical and On-Page SEO Audits",
              "url": "https://scaleseo.co/services/seo-audits",
              "provider": {
                "@id": "https://scaleseo.co/#organization"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "@id": "https://scaleseo.co/services/web-development#service",
              "name": "Website Design and Development",
              "serviceType": "Custom Website Design and Development",
              "url": "https://scaleseo.co/services/web-development",
              "provider": {
                "@id": "https://scaleseo.co/#organization"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "@id": "https://scaleseo.co/services/google-ads-management#service",
              "name": "Google Ads Management",
              "serviceType": "Pay-Per-Click Advertising Management",
              "url": "https://scaleseo.co/services/google-ads-management",
              "provider": {
                "@id": "https://scaleseo.co/#organization"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "@id": "https://scaleseo.co/services/geo#service",
              "name": "AI Search Optimization",
              "alternateName": "Generative Engine Optimization (GEO)",
              "serviceType": "AI Search Optimization",
              "url": "https://scaleseo.co/services/geo",
              "provider": {
                "@id": "https://scaleseo.co/#organization"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Digital Marketing Consulting",
              "serviceType": "Digital Marketing and SEO Consulting",
              "url": "https://scaleseo.co/services",
              "provider": {
                "@id": "https://scaleseo.co/#organization"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "@id": "https://scaleseo.co/industries/accounting-firms#service",
              "name": "SEO for Accounting Firms",
              "serviceType": "Accounting Firm Search Engine Optimization",
              "url": "https://scaleseo.co/industries/accounting-firms",
              "provider": {
                "@id": "https://scaleseo.co/#organization"
              }
            }
          }
        ]
      },
      "sameAs": [
        "https://www.linkedin.com/company/scale-seo/",
        "https://www.instagram.com/scaleseo.co/",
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
      "jobTitle": "Founder & Principal SEO Strategist",
      "image": "https://scaleseo.co/images/corbin-portrait.webp",
      "description": "Corbin Jensen is the founder and Principal SEO Strategist of Scale SEO, an independent Canadian digital marketing agency and SEO consultancy. He works directly with businesses in Canada and internationally on search engine optimization, technical SEO, website development, content strategy, local and national SEO, Google Ads management, structured data, and AI search optimization. His primary industry focus is accounting firms and professional service businesses.",
      "worksFor": {
        "@id": "https://scaleseo.co/#organization"
      },
      "knowsAbout": [
        "Search Engine Optimization",
        "Technical SEO",
        "On-Page SEO",
        "Local SEO",
        "National SEO",
        "Google Business Profile Optimization",
        "SEO Content Strategy",
        "Keyword Research",
        "SEO Competitor Analysis",
        "Website Architecture",
        "Website Design and Development",
        "Internal Linking",
        "Structured Data",
        "SEO Audits",
        "Google Ads Management",
        "AI Search Optimization",
        "Generative Engine Optimization",
        "Professional Services SEO",
        "SEO for Accounting Firms",
        "B2B Digital Marketing"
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
      "description": "Official website of Scale SEO, an independent Canadian digital marketing agency specializing in SEO for accounting firms, professional service providers, and established businesses.",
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

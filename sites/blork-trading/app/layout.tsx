import type { Metadata, Viewport } from "next";
import { GsapLayer } from "@/components/gsap-layer";
import { SiteFooter, SiteHeader } from "@/components/chrome";
import { basePath, withBase } from "@/lib/with-base";

export const metadata: Metadata = {
  metadataBase: new URL(`https://0xbarker1-cpu.github.io${basePath}`),
  title: "Blork: physical supply of oil, gas and chassis",
  description:
    "Blork supplies crude oil, natural gas, refined products and chassis from Wilmington. In 2025 the desk supplied 14.8 million barrels.",
  openGraph: {
    type: "website",
    title: "Blork: physical supply of oil, gas and chassis",
    description:
      "Crude, natural gas, refined products and chassis for mid-market buyers. 14.8 million barrels supplied in 2025.",
    images: ["/img/photo-f199587576.webp"],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: [{ url: withBase("/icon.svg"), type: "image/svg+xml" }] },
};

export const viewport: Viewport = {
  themeColor: "#dedad3",
  width: "device-width",
  initialScale: 1,
};

const rootVars = `
:root {
  --p-bg: #dedad3; --p-surface: #d3cec6; --p-ink: #0a0a0a; --p-muted: #55514c;
  --p-accent: #256f82; --p-accent-ink: #ffffff; --p-action: #256f82; --p-action-ink: #ffffff;
  --p-inv-bg: #0a0a0a; --p-inv-surface: #151515; --p-inv-ink: #dedad3; --p-inv-muted: #84827e;
  --p-inv-accent: #256f82; --p-inv-accent-ink: #ffffff; --p-inv-action: #256f82; --p-inv-action-ink: #ffffff;
  --font-display: "Work Sans", system-ui, sans-serif;
  --font-text: "Work Sans", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.025em;
  --display-tracking-xl: -0.035em;
}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-type="service" data-radius="soft" data-buttons="arrow" data-motion="true" suppressHydrationWarning>
      <head>
        <meta name="site-kind" content="other" />
        <meta name="page-type" content="service" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400..700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href={withBase("/assets/system.css")} />
        <link rel="stylesheet" href={withBase("/assets/ui/cards.css")} />
        <link rel="stylesheet" href={withBase("/assets/motion/motion.css")} />
        <link rel="stylesheet" href={withBase("/assets/layout/layout.css")} />
        <link rel="stylesheet" href={withBase("/assets/moments/pinned-chapters/moment.css")} />
        <link rel="stylesheet" href={withBase("/assets/moments/word-highlight/moment.css")} />
        <style dangerouslySetInnerHTML={{ __html: rootVars + `
@media (min-width: 1024px) {
  .hero--photo[data-calm="left"]:not([data-box="none"]) .hero__facts {
    display: grid; position: static; left: auto; right: auto; bottom: auto;
    margin-top: var(--s-6); color: var(--p-ink);
  }
  .hero--photo[data-calm="left"]:not([data-box="none"]) .hero__facts dt { color: var(--p-muted); }
}
#supply .frame--photo, #quote .frame--photo { display: block; overflow: hidden; }
#supply .frame--photo img, #quote .frame--photo img { width: 100%; height: auto; display: block; }
@media (min-width: 1024px) {
  #supply .frame--photo { height: 620px; }
  #quote .frame--photo { height: 560px; }
  #supply .frame--photo img, #quote .frame--photo img { height: 100%; object-fit: cover; }
}
` }} />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);",
          }}
        />
        <link rel="modulepreload" href={withBase("/assets/moments/moments.js")} />
        <link rel="modulepreload" href={withBase("/assets/moments/lib.js")} />
        <link rel="modulepreload" href={withBase("/assets/moments/pinned-chapters/moment.js")} />
        <link rel="modulepreload" href={withBase("/assets/moments/word-highlight/moment.js")} />
      </head>
      <body>
        {/*
          type: service
          deal: palette putty-black-teal (stone and teal for tanks and harbour water), type work-sans,
          hero photo, nav-centre, footer-columns, close-type (close-photo re-dealt: each photograph is already used),
          rhythm space (dark-band re-dealt: site-kind other takes no dark ground), buttons arrow, mark initial
          moments: pinned-chapters on #movement, word-highlight on #limit
        */}
        <SiteHeader />
        {children}
        <SiteFooter />
        <GsapLayer />
      </body>
    </html>
  );
}

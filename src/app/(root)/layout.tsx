import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { SiteLayout } from "@/components/site-layout";
import { GoogleAnalytics } from "@/components/measurement/google-analytics";
import { GoogleAnalyticsHead } from "@/components/measurement/google-analytics-head";
import { EnterAnalytics } from "@/enter/analytics";
import { EnterPreviewInstrumentation } from "@/enter/preview-instrumentation";
import { fallbackLng, getLanguageDirection } from "@/i18n/util";
import { fontVariables } from "@/lib/fonts";
import { resolveContext } from "@/seo/config";
import { renderPolicyAllowsSeo } from "../../../enter/lib/render-policy-values.mjs";
import { defaultPageRobots } from "@/seo/site-indexable";

export const metadata: Metadata = {
  icons: { icon: "/favicon.ico" },
  robots: defaultPageRobots(resolveContext()),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const lang = fallbackLng;
  const ctx = resolveContext();
  // The artifact checker must recognize a public homepage even if it is the
  // site's only page and its author omitted generateMetadata.
  const publicRoot = ctx.defaultLocaleAtRoot && ctx.config.indexing === "index" && renderPolicyAllowsSeo(ctx.renderPolicy, "/");
  return (
    <html lang={lang} dir={getLanguageDirection(lang)} data-enter-public-root={publicRoot ? "true" : undefined}>
      <head>
        <EnterPreviewInstrumentation lang={lang} />
        <GoogleAnalyticsHead />
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TKLWKMXS"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body className={`${fontVariables} flex min-h-screen flex-col bg-background font-sans text-foreground antialiased`}>
        <SiteLayout>{children}</SiteLayout>
        <EnterAnalytics />
        <GoogleAnalytics lang={lang} />
      </body>
    </html>
  );
}

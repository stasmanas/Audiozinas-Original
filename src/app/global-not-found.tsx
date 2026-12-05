import type { Metadata } from "next";
import "./globals.css";
import { EnterPreviewInstrumentation } from "@/enter/preview-instrumentation";
import { getT } from "@/i18n/server";
import { fallbackLng, getLanguageDirection, languagePath } from "@/i18n/util";

// Exported as dist/404.html: Cloudflare Pages serves it with a real 404 for
// every unknown URL.
export const metadata: Metadata = {
  title: "404 — TARP audiozinas",
  robots: { index: false, follow: true },
};

export default async function GlobalNotFound() {
  const t = await getT(fallbackLng);

  return (
    <html lang={fallbackLng} dir={getLanguageDirection(fallbackLng)}>
      <head>
        <EnterPreviewInstrumentation lang={fallbackLng} />
      </head>
      <body className="bg-background font-sans text-foreground">
        <main className="flex min-h-screen flex-col items-start justify-center px-6 py-16 md:px-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            TARP audiozinas
          </p>
          <h1 className="mt-4 text-7xl font-semibold leading-none tracking-[-0.06em] md:text-8xl">
            404
          </h1>
          <p className="mt-5 text-xl text-foreground/80">{t("notFound.title")}</p>
          <a
            href={languagePath(fallbackLng, "/")}
            className="mt-8 inline-flex border-2 border-foreground bg-foreground px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-background transition-colors hover:border-accent hover:bg-accent"
          >
            {t("notFound.actions.backHome")}
          </a>
        </main>
      </body>
    </html>
  );
}

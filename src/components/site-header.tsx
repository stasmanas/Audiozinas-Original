import Image from "next/image";
import Link from "next/link";
import { getT } from "@/i18n/server";
import { languagePath } from "@/i18n/util";

type SiteHeaderProps = {
  lang: string;
};

export async function SiteHeader({ lang }: SiteHeaderProps) {
  const t = await getT(lang);
  const home = languagePath(lang, "/");
  const works = `${home}#kureniai`;
  const about = languagePath(lang, "/apie");

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border-2 focus:border-foreground focus:bg-background focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.14em] focus:outline-none focus:ring-2 focus:ring-accent"
      >
        {t("nav.skip")}
      </a>
      <header className="border-b-2 border-foreground bg-background">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-4 md:px-8">
          <Link
            href={home}
            className="shrink-0 outline-none ring-accent focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            aria-label={t("common.appName")}
          >
            <Image
              src="/audiozinas/logo.png"
              alt={t("common.appName")}
              width={617}
              height={101}
              priority
              className="h-7 w-auto sm:h-8 md:h-10"
            />
          </Link>
          <div className="flex items-center gap-4">
            <nav
              aria-label={t("nav.label")}
              className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] sm:gap-6"
            >
              <Link
                href={works}
                className="py-2 text-foreground underline-offset-4 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                {t("nav.works")}
              </Link>
              <Link
                href={about}
                className="py-2 text-foreground underline-offset-4 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                {t("nav.about")}
              </Link>
            </nav>
            <span className="hidden h-2.5 w-2.5 bg-accent sm:block" aria-hidden="true" />
          </div>
        </div>
      </header>
    </>
  );
}

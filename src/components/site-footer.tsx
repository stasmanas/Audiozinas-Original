import Image from "next/image";
import Link from "next/link";
import { getT } from "@/i18n/server";
import { languagePath } from "@/i18n/util";
import { audiozinasCredits, audiozinasSoundcloudUrl } from "@/lib/audiozinas";

type SiteFooterProps = {
  lang: string;
};

export async function SiteFooter({ lang }: SiteFooterProps) {
  const t = await getT(lang);
  const home = languagePath(lang, "/");
  const about = languagePath(lang, "/apie");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-foreground bg-foreground text-background">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-12 md:grid-cols-[1.15fr_0.85fr_1fr] md:px-8">
        <div>
          <Link
            href={home}
            className="inline-block outline-none ring-accent focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-offset-foreground"
            aria-label={t("common.appName")}
          >
            <Image
              src="/audiozinas/logo-invert.png"
              alt={t("common.appName")}
              width={617}
              height={101}
              className="h-8 w-auto"
            />
          </Link>
          <p className="mt-5 max-w-[34ch] text-sm leading-relaxed text-background/65">
            {t("about.festival")}. {t("footer.note")}
          </p>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-background/60">
            © {year} TARP audiozinas
          </p>
        </div>

        <nav aria-label={t("nav.label")} className="font-mono text-[11px] uppercase tracking-[0.16em]">
          <p className="text-[10px] text-background/60">{t("nav.label")}</p>
          <div className="mt-4 flex flex-col items-start gap-3">
            <Link
              href={`${home}#kureniai`}
              className="underline-offset-4 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-foreground"
            >
              {t("nav.works")}
            </Link>
            <Link
              href={about}
              className="underline-offset-4 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-foreground"
            >
              {t("nav.about")}
            </Link>
            <a
              href={audiozinasSoundcloudUrl}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-foreground"
            >
              SoundCloud ↗
              <span className="sr-only"> ({t("work.newTab")})</span>
            </a>
          </div>
        </nav>

        <div className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-background/65">
          <p className="text-[10px] text-background/60">{t("about.credits")}</p>
          <p className="mt-4">
            {t("about.editors")}: {audiozinasCredits.editors.join(", ")}
          </p>
          <p className="mt-2">
            {t("about.design")}: {audiozinasCredits.design}
          </p>
          <p className="mt-2">
            {t("about.developer")}: {audiozinasCredits.developer}
          </p>
          <p className="mt-2">
            {t("about.voice")}: {audiozinasCredits.voice}
          </p>
        </div>
      </div>
    </footer>
  );
}

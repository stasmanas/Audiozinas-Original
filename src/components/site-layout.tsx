import type { ReactNode } from "react";

/**
 * The original audiozine is a single full-screen page with its own title bar.
 * The route layout is therefore just the main landmark; no site-wide header or
 * footer is imposed on the zine.
 */
export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <main id="main" className="flex flex-1 flex-col">
      {children}
    </main>
  );
}

import { Outlet } from "react-router-dom";
import { ScrollToTop } from "../components/layout/ScrollToTop";
import { SiteFooter } from "../components/layout/SiteFooter";
import { SiteHeader } from "../components/layout/SiteHeader";
import { SkipLink } from "../components/layout/SkipLink";

export function RootLayout() {
  return (
    <div id="top" className="min-h-svh bg-frame p-2 sm:p-4">
      <div className="mx-auto flex min-h-[calc(100svh-1rem)] max-w-[1600px] flex-col overflow-clip rounded-[1.5rem] border border-ink/10 bg-paper text-paper-ink sm:min-h-[calc(100svh-2rem)] sm:rounded-[2rem]">
        <ScrollToTop />
        <SkipLink />
        <SiteHeader />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}


import { Link } from "react-router-dom";
import { PageContainer } from "../components/layout/PageContainer";
import { PageMeta } from "../components/seo/PageMeta";
import { PageIntro } from "../components/ui/PageIntro";

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found — Vaisakh TG"
        noindex
        description="The page you requested does not exist on Vaisakh's portfolio."
      />
      <PageContainer>
        <PageIntro
          label="404"
          title="Page Not Found — Vaisakh TG"
          description="The page you requested does not exist or has moved."
        >
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-paper-ink px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-frame"
          >
            Return home
          </Link>
        </PageIntro>
      </PageContainer>
    </>
  );
}

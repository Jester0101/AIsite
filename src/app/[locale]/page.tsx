import { getDict, resolveLocale } from "@/lib/i18n";
import { Hero } from "@/components/Hero";
import { AuditForm } from "@/components/AuditForm";
import { pageContent } from "@/content/pages";
import { ProblemFunnel } from "@/components/ProblemFunnel";
import { ProcessPreview } from "@/components/process/ProcessPreview";

/**
 * The home page carries one line only: show the friction, get it quantified,
 * see how the work moves, start the conversation.
 *
 * Engagement, FAQ, security and team sections used to sit here as well. They
 * were duplicates of /process, /questions, /data-ownership and /studio, and
 * removing them from the home page deletes no content from the site.
 *
 * The four-direction tab panel went the same way. It was a department menu
 * that asked the reader to name their own problem before it would show them
 * anything, which is the assumption the diagnostic exists to remove — and the
 * hero already states the range in a sentence. The catalogue itself lives on
 * /services, where it is all visible at once.
 */
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const active = resolveLocale(locale);
  const dict = getDict(active);
  const pages = pageContent[active];

  return (
    <main id="main">
      <Hero dict={dict} locale={active} />
      <ProblemFunnel content={pages.homeProblems} locale={active} />
      <ProcessPreview process={pages.process} locale={active} action={pages.common.explore} />
      <AuditForm audit={dict.audit} locale={dict.locale} contact={dict.footer.contact} />
    </main>
  );
}

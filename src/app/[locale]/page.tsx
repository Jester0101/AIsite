import { getDict, resolveLocale } from "@/lib/i18n";
import { Hero } from "@/components/Hero";
import { Engagement, Faq, SecurityAndOwnership, Team } from "@/components/sections";
import { Directions } from "@/components/Directions";
import { AuditForm } from "@/components/AuditForm";
import { pageContent } from "@/content/pages";
import { ProblemFunnel } from "@/components/ProblemFunnel";
import { ProcessPreview } from "@/components/process/ProcessPreview";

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
      <Directions directions={dict.directions} cta={pages.common.viewService} locale={active} />
      <ProcessPreview process={pages.process} locale={active} action={pages.common.explore} />
      <Engagement dict={dict} />
      <SecurityAndOwnership dict={dict} />
      <Team dict={dict} />
      <Faq dict={dict} />
      <AuditForm audit={dict.audit} locale={dict.locale} contact={dict.footer.contact} />
    </main>
  );
}

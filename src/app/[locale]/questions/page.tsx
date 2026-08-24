import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { BusinessDiagnostic } from "@/components/diagnostic/BusinessDiagnostic";
import { Faq } from "@/components/sections";
import { getDict, resolveLocale } from "@/lib/i18n";
import { pageContent } from "@/content/pages";
import { diagnosticContent } from "@/content/diagnostic";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const active = resolveLocale((await params).locale);
  const c = pageContent[active];
  return pageMetadata(active, c.questions.title, c.questions.lead, "/questions");
}

/**
 * `?b=` opens the diagnostic already on the reader's trade. Outreach is
 * researched per prospect, so the link in the message can land on the branch
 * that was actually discussed instead of asking the question again.
 */
export default async function QuestionsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ b?: string }>;
}) {
  const active = resolveLocale((await params).locale);
  const { b } = await searchParams;
  const content = pageContent[active];

  return (
    <main id="main">
      <PageHero marker={content.questions.marker} title={content.questions.title} lead={content.questions.lead} locale={active} />
      <section className="border-b border-rule bg-paper-2">
        <div className="mx-auto w-full max-w-[1240px] px-4 py-14 sm:px-8 md:py-20">
          <BusinessDiagnostic
            content={diagnosticContent[active]}
            labels={content.common}
            services={content.services.items}
            locale={active}
            preset={b}
          />
        </div>
      </section>
      <Faq dict={getDict(active)} />
    </main>
  );
}

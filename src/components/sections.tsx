import {
  ArrowRight,
  CaretDown,
  CheckCircle,
  CloudCheck,
  Key,
  ShieldCheck,
  UserFocus,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import type { Dict } from "@/content/en";
import { Section } from "./ui";
import { Reveal } from "./Reveal";
import { ProcessInsert } from "./ProcessInsert";

export function Engagement({ dict }: { dict: Dict }) {
  const { engagement } = dict;

  return (
    <Section
      id="engagement"
      designation={engagement.designation}
      title={engagement.title}
      lead={engagement.lead}
      ground="paper-2"
    >
      <div className="grid overflow-hidden rounded-md border border-rule-strong bg-paper lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Reveal className="min-w-0 border-b border-rule-strong lg:border-b-0 lg:border-r">
          <ProcessInsert visual={engagement.visual} />
        </Reveal>

        <ol className="relative">
          {engagement.rows.map((row, index) => (
            <Reveal
              key={row.rev}
              as="li"
              delay={index * 55}
              className="group grid gap-5 border-b border-rule px-5 py-6 last:border-b-0 md:grid-cols-[7.5rem_1fr] md:gap-4 md:px-7"
            >
              <div className="flex items-baseline justify-between gap-4 md:block">
                <span className="marker-quiet text-pe-deep">{row.stage}</span>
                <p className="text-lg tracking-[-0.03em] text-ink md:mt-3 md:text-xl" style={{ fontStretch: "88%", fontWeight: 700 }}>
                  {row.rev}
                </p>
              </div>
              <div>
                <h3 className="text-xl leading-tight text-ink" style={{ fontStretch: "92%", fontWeight: 650 }}>
                  {row.name}
                </h3>
                <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-ink-dim md:text-base">{row.detail}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      <Reveal className="mt-5">
        <div className="flex flex-col gap-5 rounded-md bg-pe px-6 py-6 text-ink md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[62ch] text-xl leading-snug tracking-[-0.02em] md:text-2xl" style={{ fontStretch: "92%", fontWeight: 650 }}>
            {engagement.promise}
          </p>
          <div className="flex shrink-0 items-center gap-3" aria-hidden>
            {engagement.rows.map((row, index) => (
              <span key={row.rev} className="flex items-center gap-3">
                <span className="size-2.5 rounded-full border-2 border-ink bg-paper" />
                {index < engagement.rows.length - 1 ? <ArrowRight className="size-4" weight="bold" /> : null}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export function SecurityAndOwnership({ dict }: { dict: Dict }) {
  const { data } = dict;
  const icons = [Key, ShieldCheck, CloudCheck, UserFocus];

  return (
    <Section id="data" designation={data.designation} title={data.title} lead={data.lead}>
      <div className="grid gap-8 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <Reveal>
          <div className="relative min-h-[390px] overflow-hidden rounded-md bg-pe p-6 md:min-h-[420px] md:p-9">
            <ShieldCheck className="size-[36px] text-ink" weight="fill" />
            <p className="mt-8 max-w-[10ch] text-4xl leading-[0.92] tracking-[-0.05em] text-ink md:mt-12 md:text-5xl" style={{ fontStretch: "84%", fontWeight: 720 }}>
              {data.tagLine}
            </p>
            <p className="mt-4 max-w-[30ch] text-base leading-relaxed text-ink/70 md:mt-5">{data.tagSub}</p>
            <ul className="mt-6 grid gap-3 border-t border-ink/20 pt-5 md:mt-8">
              {data.controls.map((control) => (
                <li key={control} className="flex items-start gap-3 text-sm leading-snug text-ink/75">
                  <CheckCircle className="mt-0.5 size-[18px] shrink-0" weight="fill" aria-hidden />
                  <span>{control}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <ol className="grid gap-x-8 sm:grid-cols-2">
          {data.points.map((point, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal key={point.tag} as="li" delay={index * 55} className="border-t border-rule py-6">
                <Icon className="size-[24px] text-pe-deep" weight="duotone" />
                <h3 className="mt-5 text-xl leading-tight text-ink" style={{ fontStretch: "92%", fontWeight: 650 }}>
                  {point.name}
                </h3>
                <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-ink-dim md:text-base">{point.body}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}

export function Team({ dict }: { dict: Dict }) {
  const { team } = dict;

  return (
    <Section id="team" designation={team.designation} title={team.title} lead={team.lead} ground="paper-2">
      <Reveal>
        <div className="grid overflow-hidden rounded-md border border-rule-strong bg-paper lg:grid-cols-[0.62fr_1.38fr]">
          <div className="relative min-h-[270px] overflow-hidden bg-pe p-7 text-ink md:p-9">
            <span className="marker">A&amp;I</span>
            <span className="absolute -bottom-9 -right-2 text-[11rem] leading-none tracking-[-0.09em] text-ink/10" style={{ fontStretch: "80%", fontWeight: 750 }} aria-hidden>
              A+I
            </span>
            <div className="absolute bottom-8 left-8 right-8 space-y-3">
              {team.body.map((line) => <p key={line} className="max-w-[28ch] text-base leading-relaxed text-ink/70">{line}</p>)}
            </div>
          </div>
          <div className="grid sm:grid-cols-2">
            {team.roles.map((person) => (
              <article key={person.name} className="border-b border-rule p-7 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 md:p-10 lg:p-12">
                <p className="marker-quiet text-pe-deep">{person.role}</p>
                <h3 className="mt-6 text-4xl leading-none tracking-[-0.04em] text-ink" style={{ fontStretch: "86%", fontWeight: 700 }}>{person.name}</h3>
                <p className="mt-6 max-w-[32ch] text-base leading-relaxed text-ink-dim md:text-lg">{person.body}</p>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export function Faq({ dict }: { dict: Dict }) {
  const { faq } = dict;

  return (
    <Section id="faq" designation={faq.designation} title={faq.title} lead={faq.lead} ground="paper-2">
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:gap-10">
        <Reveal>
          <aside className="rounded-md bg-pe p-6 text-ink md:p-8 lg:sticky lg:top-24">
            <p className="marker-quiet text-ink/55">{faq.panelLabel}</p>
            <h3
              className="mt-5 max-w-[13ch] text-3xl leading-[0.98] tracking-[-0.045em] md:text-4xl"
              style={{ fontStretch: "88%", fontWeight: 720 }}
            >
              {faq.panelTitle}
            </h3>
            <p className="mt-5 max-w-[34ch] text-base leading-relaxed text-ink/70">{faq.panelBody}</p>

            <ul className="mt-7 border-y border-ink/15">
              {faq.assurances.map((assurance) => (
                <li key={assurance} className="flex items-start gap-3 border-b border-ink/15 py-4 text-sm leading-snug last:border-b-0 md:text-base">
                  <CheckCircle className="mt-0.5 size-[19px] shrink-0" weight="fill" aria-hidden />
                  <span>{assurance}</span>
                </li>
              ))}
            </ul>

            <Link
              href={`/${dict.locale}/questions`}
              className="mt-7 inline-flex min-h-12 w-full items-center justify-between gap-4 rounded-sm bg-ink px-5 py-3 text-sm text-paper transition-colors duration-200 hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              style={{ fontWeight: 700 }}
            >
              {faq.cta}
              <ArrowRight className="size-[18px] shrink-0" weight="bold" aria-hidden />
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-ink/55">{faq.ctaNote}</p>
          </aside>
        </Reveal>

        <div className="overflow-hidden rounded-md border border-rule-strong bg-paper">
          {faq.items.map((item, index) => (
            <Reveal key={item.q} delay={index * 35} className="border-b border-rule last:border-b-0">
              <details className="group" name="faq-objections" open={index === 0}>
                <summary className="flex min-h-20 cursor-pointer list-none items-start justify-between gap-5 px-5 py-6 text-lg text-ink transition-colors duration-200 marker:hidden hover:text-pe-deep md:px-7">
                  <span className="max-w-[38ch]" style={{ fontStretch: "92%", fontWeight: 650 }}>
                    {item.q}
                  </span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-rule-strong transition-colors duration-200 group-open:border-pe-deep group-open:bg-pe">
                    <CaretDown className="size-[17px] transition-transform duration-300 group-open:rotate-180" weight="bold" aria-hidden />
                  </span>
                </summary>
                <p className="max-w-[58ch] px-5 pb-7 pr-14 text-base leading-relaxed text-ink-dim md:px-7 md:pr-20">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

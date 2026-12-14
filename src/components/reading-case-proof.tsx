import Link from "next/link";

const CASE_URL = "/portfolio/professional-services-reading-seo-growth/";

/**
 * Compact proof block for /services/seo-consultant-reading/.
 * Every figure and the work description come from the published case at CASE_URL
 * (src/content/portfolio/professional-services-reading-seo-growth/). The client
 * is withheld in that case, so this block stays anonymised and adds no new numbers.
 */
export function ReadingCaseProof() {
  return (
    <section
      aria-labelledby="reading-case-proof-heading"
      className="my-10 rounded-xl border border-border bg-card p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
        Reading client result
      </p>
      <h2
        id="reading-case-proof-heading"
        className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
      >
        A Reading professional services firm: 180 to 620 organic visits a month
      </h2>

      <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <dt className="text-sm text-muted-foreground">Baseline: organic visits a month</dt>
          <dd className="mt-1 text-3xl font-semibold text-foreground">180</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Outcome: organic visits a month</dt>
          <dd className="mt-1 text-3xl font-semibold text-foreground">620</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Period</dt>
          <dd className="mt-1 text-3xl font-semibold text-foreground">9 months</dd>
          <dd className="text-sm text-muted-foreground">2025</dd>
        </div>
      </dl>

      <p className="mt-5 text-base leading-relaxed text-foreground">
        What I did: a technical audit, a topical map for the firm&rsquo;s practice areas,
        content across that cluster, restructured internal linking and local SEO clean-up.
      </p>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Client name withheld. Figures are as published in the case study: a before and
        after comparison over the engagement, not a controlled test.
      </p>

      <p className="mt-4">
        <Link
          href={CASE_URL}
          className="font-medium text-brand underline underline-offset-4 hover:text-foreground"
        >
          Read the full case study
        </Link>
      </p>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { Breadcrumb } from "@/components/breadcrumb";
import { GradientButton } from "@/components/ui/gradient-button";
import { schemaGraph, breadcrumbSchema } from "@/lib/schema";
import { AiVisibilityRoadmap, type RoadmapRow } from "@/components/ai-visibility-roadmap";
import {
  SAMPLE_OBSERVATION as OBS,
  CITED_URLS,
  OUTCOMES,
  COMPETITORS_AS_SHOWN,
  PORTRAYAL,
  REFERRALS,
} from "@/data/ai-visibility-sample";

const URL_ = "https://sunnypatel.co.uk/ai-visibility/sample-report/";

export function generateMetadata() {
  return buildMetadata({
    title: "AI Visibility Audit Sample: One Question, One Run",
    description:
      "Worked example of the £795 AI Visibility Audit: one dated, signed-out ChatGPT question on my own business. Mention, citation and recommendation kept separate.",
    path: "/ai-visibility/sample-report",
  });
}

const SCHEMA = schemaGraph(
  {
    "@type": "WebPage",
    "@id": `${URL_}#webpage`,
    url: URL_,
    name: "AI Visibility Audit Sample: One Question, One Run",
    description:
      "A small demonstration of the AI Visibility Audit method on the author's own business: one ChatGPT question, one signed-out run, dated 2 November 2026.",
    inLanguage: "en-GB",
    dateModified: "2026-12-14",
    isPartOf: { "@id": "https://sunnypatel.co.uk/#website" },
    about: { "@id": "https://sunnypatel.co.uk/ai-visibility/#service" },
    author: { "@id": "https://sunnypatel.co.uk/#person" },
  },
  breadcrumbSchema([
    { name: "Home", url: "https://sunnypatel.co.uk/" },
    { name: "AI Visibility Audit", url: "https://sunnypatel.co.uk/ai-visibility/" },
    { name: "Sample report", url: URL_ },
  ])
);


/** Roadmap rows derived only from the one observation above. "You" is the business being audited, here my own. */
const SAMPLE_ROADMAP_ROWS: RoadmapRow[] = [
  {
    finding: "The answer cited my homepage, not my Reading service page",
    evidence: "Run 1 cited URL list (section 3)",
    owner: "You",
    effort: "Half a day",
    action:
      "Check that the Reading service page states the same facts the answer used (independent, services, £495 audit) and is linked clearly from the homepage.",
    retest:
      "Rerun the same question and record which URL is cited. One run cannot show whether the homepage citation is stable.",
  },
  {
    finding: "\"Free 20-minute initial diagnosis call\" is described inconsistently on my site",
    evidence: "Portrayal check (section 4): some pages say call, others a form request",
    owner: "You",
    effort: "Under 1 hour",
    action: "Pick one description of the free diagnosis and use it on every page.",
    retest: "Rerun the question and the branded checks, then compare how the offer is described.",
  },
  {
    finding: "The £795 audit is not in the answer",
    evidence: "Portrayal check (section 4): the offer post-dates the capture",
    owner: "You",
    effort: "Under 1 hour",
    action: "No change yet. The answer predates the offer, so there is nothing to fix until a newer run shows it missing.",
    retest: "Run the same question again and record whether the audit is mentioned.",
  },
  {
    finding: "Only one run is on file",
    evidence: "Run structure (above): runs 2 and 3 not on file",
    owner: "Me, under separate scope",
    effort: "Under 1 hour",
    action: "Complete two more signed-out runs on separate days before treating any of this as a baseline.",
    retest: "Report all three runs side by side, with any missing run labelled missing, never zero.",
  },
];

const H2 = "mb-4 text-2xl font-bold text-foreground";
const H2_STYLE = { fontFamily: "var(--font-heading)", letterSpacing: "-0.02em" } as const;
const CARD = "rounded-xl border border-hairline bg-wash dark:border-white/[0.08] dark:bg-white/[0.02]";
const TH = "px-4 py-3 text-left text-xs font-semibold uppercase tracking-widest text-muted-foreground";
const TD = "px-4 py-3 align-top text-sm leading-relaxed text-muted-foreground";

export default function SampleReportPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SCHEMA }} />
      <main className="relative min-h-screen bg-background">
        <Navbar />
        <div id="main-content" tabIndex={-1} />

        <header className="relative overflow-hidden pb-12 pt-32">
          <div className="relative z-10 mx-auto max-w-3xl px-6">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "AI Visibility Audit", href: "/ai-visibility/" },
                { label: "Sample report" },
              ]}
            />
            <p className="mb-3 mt-4 text-xs font-semibold uppercase tracking-widest text-brand">
              Sample report
            </p>
            <h1
              className="text-3xl font-bold text-foreground md:text-5xl"
              style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}
            >
              What an AI visibility finding looks like: one question, one run
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              This is a small demonstration on my own business. I asked ChatGPT one buyer
              question, signed out, once, and recorded what it said. It shows the format of the{" "}
              <Link href="/ai-visibility/" className="text-brand underline underline-offset-4 hover:text-foreground">
                £795 AI Visibility Audit
              </Link>
              . It is not a client result and it is not a statistically meaningful sample.
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-hairline dark:via-white/[0.08] to-transparent" />
        </header>

        <div className="mx-auto max-w-3xl px-6 py-12">
          {/* Scope */}
          <section className="mb-16" aria-labelledby="scope">
            <h2 id="scope" className={H2} style={H2_STYLE}>
              What this sample is, and what it is not
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                <strong className="font-semibold text-foreground">This sample:</strong> 1
                question, 1 run, 1 engine, my own business. It uses the same layout a client
                report uses.
              </p>
              <p>
                <strong className="font-semibold text-foreground">A client audit:</strong> 20
                agreed buyer questions, each asked 3 times on separate days (60 answers),
                with two competitors coded from the same answers, a source map, a check for
                wrong facts, ten ranked fixes, the raw answer sheet and a walkthrough.
                ChatGPT only.
              </p>
            </div>
          </section>

          {/* Conditions */}
          <section className="mb-16" aria-labelledby="conditions">
            <h2 id="conditions" className={H2} style={H2_STYLE}>
              1. The question and the test conditions
            </h2>
            <div className="overflow-x-auto rounded-xl border border-hairline dark:border-white/[0.08]" tabIndex={0} role="region" aria-labelledby="conditions">
              <table className="w-full min-w-[480px] border-collapse">
                <caption className="sr-only">Test conditions for the sample observation</caption>
                <tbody className="divide-y divide-hairline dark:divide-white/[0.08]">
                  {[
                    ["Exact question", `"${OBS.question}"`],
                    ["Captured (UTC)", OBS.capturedUtc],
                    ["Captured (London)", OBS.capturedLondon],
                    ["Engine and interface", OBS.engine],
                    ["Signed-out state", OBS.state],
                    ["Locale and network", OBS.locale],
                    ["Execution mode", OBS.mode],
                    ["Follow-ups", OBS.followUps],
                    ["Runs observed", "1 (see the run structure below)"],
                  ].map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row" className="w-1/3 px-4 py-3 text-left align-top text-sm font-semibold text-foreground">
                        {k}
                      </th>
                      <td className={TD}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Panel reference: {OBS.panelId}, prompt {OBS.promptId}. The question named a town but no
              searcher location, so ChatGPT may localise to the runner&apos;s connection.
            </p>
          </section>

          {/* Outcomes */}
          <section className="mb-16" aria-labelledby="outcomes">
            <h2 id="outcomes" className={H2} style={H2_STYLE}>
              2. What was observed: three separate outcomes
            </h2>
            <p className="mb-4 text-base leading-relaxed text-muted-foreground">
              Being named, having a page cited and being recommended are different events.
              They are recorded in separate rows and never added into one score. Counts are out
              of 1 answer, so no percentage is shown.
            </p>
            <div className="overflow-x-auto rounded-xl border border-hairline dark:border-white/[0.08]" tabIndex={0} role="region" aria-labelledby="outcomes">
              <table className="w-full min-w-[520px] border-collapse">
                <caption className="sr-only">Mention, owned-page citation and recommendation for the one answer observed</caption>
                <thead className="bg-wash dark:bg-white/[0.03]">
                  <tr>
                    <th scope="col" className={TH}>Outcome</th>
                    <th scope="col" className={TH}>Observed (1 answer)</th>
                    <th scope="col" className={TH}>Detail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline dark:divide-white/[0.08]">
                  {OUTCOMES.map((o) => (
                    <tr key={o.outcome}>
                      <th scope="row" className="px-4 py-3 text-left align-top text-sm font-semibold text-foreground">
                        {o.outcome}
                      </th>
                      <td className="px-4 py-3 align-top text-sm font-medium text-foreground">{o.observed}</td>
                      <td className={TD}>{o.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Run structure */}
          <section className="mb-16" aria-labelledby="runs">
            <h2 id="runs" className={H2} style={H2_STYLE}>
              Run structure: one real run, two not on file
            </h2>
            <p className="mb-4 text-base leading-relaxed text-muted-foreground">
              A client audit asks each question three times on separate days, so variation
              between runs can be reported. For this sample only the first run is on file.
              The other two columns show the format, with no values.
            </p>
            <div className="overflow-x-auto rounded-xl border border-hairline dark:border-white/[0.08]" tabIndex={0} role="region" aria-labelledby="runs">
              <table className="w-full min-w-[520px] border-collapse">
                <caption className="sr-only">Run structure for the sample question: one run captured, two not on file</caption>
                <thead className="bg-wash dark:bg-white/[0.03]">
                  <tr>
                    <th scope="col" className={TH}>Outcome</th>
                    <th scope="col" className={TH}>Run 1 (2 Nov 2026)</th>
                    <th scope="col" className={TH}>Run 2</th>
                    <th scope="col" className={TH}>Run 3</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline dark:divide-white/[0.08]">
                  <tr>
                    <th scope="row" className="px-4 py-3 text-left text-sm font-semibold text-foreground">Named mention</th>
                    <td className={TD}>Yes</td>
                    <td className={TD}>Not on file</td>
                    <td className={TD}>Not on file</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 py-3 text-left text-sm font-semibold text-foreground">Owned-page citation</th>
                    <td className={TD}>Yes (homepage)</td>
                    <td className={TD}>Not on file</td>
                    <td className={TD}>Not on file</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 py-3 text-left text-sm font-semibold text-foreground">Recommendation</th>
                    <td className={TD}>Yes (1 of 3)</td>
                    <td className={TD}>Not on file</td>
                    <td className={TD}>Not on file</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Illustrative format, not an observation: the Run 2 and Run 3 columns are empty on
              purpose. One run cannot show how much the answer varies.
            </p>
          </section>

          {/* Sources */}
          <section className="mb-16" aria-labelledby="sources">
            <h2 id="sources" className={H2} style={H2_STYLE}>
              3. URLs ChatGPT cited, and the other providers shown
            </h2>
            <div className="overflow-x-auto rounded-xl border border-hairline dark:border-white/[0.08]" tabIndex={0} role="region" aria-labelledby="sources">
              <table className="w-full min-w-[520px] border-collapse">
                <caption className="sr-only">URLs cited in the answer, in the order shown</caption>
                <thead className="bg-wash dark:bg-white/[0.03]">
                  <tr>
                    <th scope="col" className={TH}>Order</th>
                    <th scope="col" className={TH}>Cited URL</th>
                    <th scope="col" className={TH}>Owner</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline dark:divide-white/[0.08]">
                  {CITED_URLS.map((c) => (
                    <tr key={c.url}>
                      <td className={TD}>{c.position}</td>
                      <td className={`${TD} break-all`}>{c.url}</td>
                      <td className={TD}>{c.owner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Two other providers appeared as ChatGPT presented them:{" "}
              {COMPETITORS_AS_SHOWN.map((c, i) => (
                <span key={c.name}>
                  {c.name} (position {c.position}, {c.label.toLowerCase()})
                  {i < COMPETITORS_AS_SHOWN.length - 1 ? ", " : ". "}
                </span>
              ))}
              I have not evaluated them. In a client audit, two competitors you choose are
              coded across all 60 answers. In this answer each provider was cited by its own
              homepage; no directory, list article or review site was cited. A full audit
              collects every cited URL across the 60 answers into a ranked source map.
            </p>
          </section>

          {/* Portrayal */}
          <section className="mb-16" aria-labelledby="portrayal">
            <h2 id="portrayal" className={H2} style={H2_STYLE}>
              4. Portrayal check: is what ChatGPT said about me true?
            </h2>
            <p className="mb-4 text-base leading-relaxed text-muted-foreground">
              Each fact ChatGPT stated was checked against the current site on 14 December 2026.
            </p>
            <div className="overflow-x-auto rounded-xl border border-hairline dark:border-white/[0.08]" tabIndex={0} role="region" aria-labelledby="portrayal">
              <table className="w-full min-w-[560px] border-collapse">
                <caption className="sr-only">Facts stated about the business, checked against the current site</caption>
                <thead className="bg-wash dark:bg-white/[0.03]">
                  <tr>
                    <th scope="col" className={TH}>What ChatGPT said</th>
                    <th scope="col" className={TH}>Status</th>
                    <th scope="col" className={TH}>Check against the site</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline dark:divide-white/[0.08]">
                  {PORTRAYAL.map((p) => (
                    <tr key={p.claim}>
                      <th scope="row" className="px-4 py-3 text-left align-top text-sm font-semibold text-foreground">
                        {p.claim}
                      </th>
                      <td className="px-4 py-3 align-top text-sm font-medium text-foreground">{p.status}</td>
                      <td className={TD}>{p.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              In a client audit, every wrong or out-of-date fact becomes a fix with the page
              most likely to be the source.
            </p>
          </section>

          {/* Referrals */}
          <section className="mb-16" aria-labelledby="referrals">
            <h2 id="referrals" className={H2} style={H2_STYLE}>
              5. Referral visits: a different source and a different window
            </h2>
            <p className="mb-4 text-base leading-relaxed text-muted-foreground">
              GA4 records visits attributed to assistant source labels. That is a separate
              measurement from the answer observation above. It does not count citations, does
              not show why ChatGPT chose a page and is not added to anything in section 2. These
              figures come from my published{" "}
              <Link href="/blog/ai-referral-traffic-study/" className="text-brand underline underline-offset-4 hover:text-foreground">
                AI referral traffic study
              </Link>{" "}
              and{" "}
              <Link href="/ai-visibility-results/" className="text-brand underline underline-offset-4 hover:text-foreground">
                AI visibility results
              </Link>
              , with their windows.
            </p>
            <div className="overflow-x-auto rounded-xl border border-hairline dark:border-white/[0.08]" tabIndex={0} role="region" aria-labelledby="referrals">
              <table className="w-full min-w-[520px] border-collapse">
                <caption className="sr-only">GA4 assistant-attributed sessions on sunnypatel.co.uk, two overlapping windows</caption>
                <thead className="bg-wash dark:bg-white/[0.03]">
                  <tr>
                    <th scope="col" className={TH}>Window</th>
                    <th scope="col" className={TH}>Source</th>
                    <th scope="col" className={TH}>Sessions</th>
                    <th scope="col" className={TH}>Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline dark:divide-white/[0.08]">
                  {REFERRALS.map((r) => (
                    <tr key={r.window}>
                      <th scope="row" className="px-4 py-3 text-left align-top text-sm font-semibold text-foreground">{r.window}</th>
                      <td className={TD}>{r.edition}</td>
                      <td className="px-4 py-3 align-top text-sm font-medium text-foreground">{r.sessions}</td>
                      <td className={TD}>{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Limits */}
          <section className="mb-16" aria-labelledby="limits">
            <h2 id="limits" className={H2} style={H2_STYLE}>
              What one run cannot tell you
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-foreground">
              <li>One run cannot show variance. Ask again and the list can change.</li>
              <li>The answer may be localised to the runner&apos;s IP, so a different location can give a different list.</li>
              <li>Answers change over time. This one is dated 2 November 2026.</li>
              <li>The question mentions Reading, where I am based. An unlocated national question would test something different.</li>
              <li>A mention or citation does not show that the assistant would repeat it, or that any visit or enquiry followed.</li>
            </ul>
          </section>

          <AiVisibilityRoadmap
            rows={SAMPLE_ROADMAP_ROWS}
            note="Rows below come from the one real run on this page. Owners are written as if I were the client. Your roadmap is built from your own 60 answers."
          />

          {/* CTA */}
          <section className={`${CARD} p-6`} aria-labelledby="cta">
            <h2 id="cta" className="mb-2 text-xl font-bold text-foreground" style={H2_STYLE}>
              Want this for your business, with 20 questions and 3 runs?
            </h2>
            <p className="mb-5 text-base leading-relaxed text-muted-foreground">
              The audit is a fixed £795, delivered in 2 weeks, ChatGPT only, with a walkthrough call.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <GradientButton asChild>
                <Link
                  href="/ai-visibility/#book"
                  className="gap-2"
                  data-cta-location="ai_visibility_sample_report"
                  data-cta-offer="ai_visibility_audit"
                >
                  Book the Audit: £795
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </GradientButton>
              <Link href="/ai-visibility/" className="link-quiet">
                Back to the audit details
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </section>
        </div>

        <Footer />
      </main>
    </>
  );
}

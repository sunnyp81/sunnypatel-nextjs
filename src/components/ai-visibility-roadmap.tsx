import { CheckCircle2 } from "lucide-react";

export type RoadmapOwner =
  | "You"
  | "Your developer"
  | "Me, under separate scope"
  | "Third-party editor";

export interface RoadmapRow {
  /** What was found. */
  finding: string;
  /** How the finding was established, e.g. "Technical check". */
  evidence: string;
  owner: RoadmapOwner;
  /** Effort band, e.g. "Under 1 hour". */
  effort: string;
  action: string;
  /** How the change is retested or measured. */
  retest: string;
}

export const EXAMPLE_ROADMAP_ROWS: RoadmapRow[] = [
  {
    finding: "OAI-SearchBot is blocked by robots.txt or a firewall rule",
    evidence: "Technical check of robots.txt and server responses",
    owner: "Your developer",
    effort: "Under 1 hour",
    action:
      "Allow OAI-SearchBot on the pages you want eligible to appear in ChatGPT search. GPTBot controls training, so decide that separately.",
    retest:
      "Look for OAI-SearchBot requests in your server logs, then rerun the same frozen question set.",
  },
  {
    finding: "A wrong fact appears in answers, such as an outdated price",
    evidence: "Observed in the answers, checked against your site",
    owner: "You",
    effort: "Under 1 hour",
    action:
      "Correct the page that states the fact and make sure every page on your site gives the same current figure.",
    retest:
      "Rerun the same questions at the interval agreed in the walkthrough and count whether the wrong fact recurs.",
  },
  {
    finding: "No page on your site answers a buyer question directly",
    evidence: "Observed in the answers, confirmed by a site review",
    owner: "Me, under separate scope",
    effort: "1 to 3 days",
    action:
      "Publish one page that answers the question plainly, with facts a reader can verify.",
    retest:
      "Rerun the same questions and record whether the page is cited. A citation is an observation, not a promise.",
  },
  {
    finding:
      "A competitor is cited from a third-party list that does not include you",
    evidence: "Source map of the pages the answers cite",
    owner: "Third-party editor",
    effort: "Ongoing",
    action:
      "Check whether the list is relevant and current, then send the editor accurate facts about your business. Inclusion is the editor's decision.",
    retest:
      "Recheck the list page and rerun the questions that cited it.",
  },
  {
    finding: "Business details differ between your pages and structured data",
    evidence: "Site review comparing visible text with markup",
    owner: "Your developer",
    effort: "Half a day",
    action:
      "Make structured data match the visible information. Google requires no special AI schema for AI Overviews or AI Mode.",
    retest:
      "Validate the markup, then recheck the answers that stated the conflicting detail.",
  },
  {
    finding: "Assistant referrals are not separated in your analytics",
    evidence: "Analytics review",
    owner: "You",
    effort: "Under 1 hour",
    action:
      "Create a report that isolates visits referred by AI assistants so they stop sitting inside other channels.",
    retest:
      "Review GA4 assistant referrals monthly. Referral counts alone do not show why an answer cited you.",
  },
];

const IN_AUDIT = [
  "60 ChatGPT answers: 20 agreed buyer questions, three runs each",
  "Mention, citation and recommendation counted separately",
  "Two competitors coded from the same answers",
  "Source map, wrong-fact check and ranked top ten fixes",
  "Raw answer sheet and a walkthrough call, delivered in 2 weeks",
  "Fixed fee: £795",
];

const SEPARATE = [
  "Website changes, content production and external coverage",
  "Fractional support from £1,500 per month, audit fee credited against the first month, no minimum contract",
  "Delivery allowance, named tasks, owners, tool costs and approvals agreed in writing first",
  "External coverage depends on editors and is not guaranteed",
  "Your team can carry out the fix list without me",
];

const H2_STYLE = { fontFamily: "var(--font-heading)", letterSpacing: "-0.02em" } as const;

interface AiVisibilityRoadmapProps {
  /** Rows to render. Defaults to the labelled example rows. */
  rows?: RoadmapRow[];
  /** Set true when rows come from a real observation, which swaps the example label. */
  rowsAreReal?: boolean;
  /** Optional replacement for the default label under the heading. */
  note?: string;
}

export function AiVisibilityRoadmap({
  rows = EXAMPLE_ROADMAP_ROWS,
  rowsAreReal = false,
  note,
}: AiVisibilityRoadmapProps) {
  const label =
    note ??
    (rowsAreReal
      ? "Rows below come from a real observation. Your roadmap is built from your own answers."
      : "Example rows showing the format. Your roadmap is built from your own answers.");

  return (
    <section id="next-steps" aria-labelledby="next-steps-heading" className="mb-16 scroll-mt-24">
      <h2
        id="next-steps-heading"
        className="mb-3 text-2xl font-bold text-foreground"
        style={H2_STYLE}
      >
        What happens after the findings
      </h2>
      <p className="mb-2 text-base leading-relaxed text-muted-foreground">
        Each fix in the ranked list names who does it, how long it takes and how it is retested.
      </p>
      <p className="mb-6 text-sm font-medium text-foreground">{label}</p>

      <div className="md:overflow-x-auto" tabIndex={0} role="region" aria-labelledby="next-steps-heading">
        <table className="block w-full border-collapse text-left text-sm md:table">
          <caption className="sr-only">
            Roadmap rows: finding, owner, effort, action and retest
          </caption>
          <thead className="sr-only md:table-header-group md:not-sr-only">
            <tr className="md:border-b md:border-hairline md:dark:border-white/[0.08]">
              {["Finding", "Owner", "Effort", "Action", "Retest or measurement"].map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="px-3 py-3 text-xs font-semibold text-foreground"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {rows.map((r) => (
              <tr
                key={r.finding}
                className="mb-4 block rounded-xl border border-hairline bg-wash p-4 dark:border-white/[0.08] dark:bg-white/[0.02] md:mb-0 md:table-row md:rounded-none md:border-0 md:border-b md:bg-transparent md:p-0 md:dark:bg-transparent"
              >
                <th
                  scope="row"
                  className="block pb-2 text-left font-medium text-foreground md:table-cell md:px-3 md:py-4 md:align-top"
                >
                  {r.finding}
                  <span className="mt-1 block text-xs font-normal text-muted-foreground">
                    Evidence: {r.evidence}
                  </span>
                </th>
                <Cell label="Owner">{r.owner}</Cell>
                <Cell label="Effort">{r.effort}</Cell>
                <Cell label="Action">{r.action}</Cell>
                <Cell label="Retest or measurement">{r.retest}</Cell>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        Access and eligibility guidance:{" "}
        <a
          href="https://developers.openai.com/api/docs/bots"
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand underline"
        >
          OpenAI crawler controls
        </a>{" "}
        and{" "}
        <a
          href="https://developers.google.com/search/docs/appearance/ai-features"
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand underline"
        >
          Google AI feature requirements
        </a>
        .
      </p>

      <h3 className="mb-4 mt-10 text-lg font-semibold text-foreground" style={H2_STYLE}>
        Audit and implementation are separate
      </h3>
      <div className="grid gap-4 md:grid-cols-2">
        <Column title="In the £795 audit" items={IN_AUDIT} />
        <Column title="Separately agreed implementation" items={SEPARATE} />
      </div>
    </section>
  );
}

function Cell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <td className="block py-1 leading-relaxed text-muted-foreground md:table-cell md:px-3 md:py-4 md:align-top">
      <span className="block text-xs font-semibold text-foreground md:hidden">{label}</span>
      {children}
    </td>
  );
}

function Column({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-hairline bg-wash p-5 dark:border-white/[0.08] dark:bg-white/[0.02]">
      <h4 className="mb-3 text-sm font-semibold text-foreground">{title}</h4>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

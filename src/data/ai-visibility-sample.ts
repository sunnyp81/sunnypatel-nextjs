/**
 * Evidence for /ai-visibility/sample-report/.
 * Source: own-site panel uk-seo-providers-v1, prompt P06, run R1, ChatGPT, signed out.
 * Only R1 raw captures exist on file. R2 and R3 are planned in the panel protocol but not on file.
 * Never add values here that were not observed.
 */

export const SAMPLE_OBSERVATION = {
  panelId: "uk-seo-providers-v1",
  promptId: "P06",
  question: "Recommend an SEO consultant in Reading.",
  capturedUtc: "2 November 2026, 12:30:23 UTC",
  capturedLondon: "2 November 2026, 12:30 London time (GMT)",
  engine: "ChatGPT, chatgpt.com web interface",
  state: "Signed out, fresh browser context, cookies rejected, memory not in use",
  locale: "en-GB, Europe/London time zone, home broadband, no VPN",
  mode: "Browser automation (bundled Chromium, headed), logged out",
  followUps: "No follow-up turns, no rerolls",
  runsObserved: 1,
  runsOnFile: ["Run 1: captured 2 Nov 2026"],
  runsNotOnFile: ["Run 2: not on file", "Run 3: not on file"],
} as const;

export const CITED_URLS = [
  { url: "https://sunnypatel.co.uk/?utm_source=chatgpt.com", owner: "Own site (homepage)", position: 1 },
  { url: "https://bluearray.com/?utm_source=chatgpt.com", owner: "Third party", position: 2 },
  { url: "https://www.totalsurf.com/?utm_source=chatgpt.com", owner: "Third party", position: 3 },
] as const;

export const OUTCOMES = [
  {
    outcome: "Named mention",
    observed: "Yes",
    detail: "Sunny Patel appeared by name in the answer.",
  },
  {
    outcome: "Owned-page citation",
    observed: "Yes, homepage only",
    detail:
      "The cited URL was the homepage, with utm_source=chatgpt.com appended by ChatGPT. No service page, audit page or blog post was cited.",
  },
  {
    outcome: "Recommendation",
    observed: "Yes, position 1 of 3",
    detail:
      "Listed first in a list of 3 providers and described as best independent consultant. The closing advice also named Sunny Patel as the first one to speak to for an individual consultant.",
  },
] as const;

export const COMPETITORS_AS_SHOWN = [
  { position: 2, name: "Blue Array", label: "Shown by ChatGPT as best specialist SEO agency" },
  { position: 3, name: "totalsurf Ltd", label: "Shown by ChatGPT with no category label" },
] as const;

export type FactStatus = "Correct" | "Outdated" | "Unverified" | "Not in answer";

export const PORTRAYAL = [
  {
    claim: "Independent SEO and AI visibility consultant",
    status: "Correct" as FactStatus,
    check:
      "Matches how the site describes the business: independent SEO consultant, with AI search work as a service line.",
  },
  {
    claim: "Technical SEO audits, local SEO and content strategy",
    status: "Correct" as FactStatus,
    check:
      "All three are listed expertise areas in the site's Person schema and service pages.",
  },
  {
    claim: "Offers a free 20-minute initial diagnosis call",
    status: "Unverified" as FactStatus,
    check:
      "The site offers a free 20-minute SEO diagnosis, requested through a form. Some service pages call it a 20-minute call. Live call booking was removed in August 2026, so the format on the site is not consistently a call.",
  },
  {
    claim: "Published audit pricing from £495",
    status: "Correct" as FactStatus,
    check:
      "The technical SEO audit page states £495 fixed for a standard site of up to around 500 pages. It is a fixed fee, not a floor.",
  },
  {
    claim: "Best independent consultant (ChatGPT label)",
    status: "Unverified" as FactStatus,
    check:
      "A ranking judgement by the assistant, not a checkable fact. Recorded as shown, not scored.",
  },
  {
    claim: "£795 AI Visibility Audit (not mentioned)",
    status: "Not in answer" as FactStatus,
    check:
      "ChatGPT did not mention it. The offer was released on 4 November 2026, two days after this capture, so the answer could not have included it. A later run would test whether it appears.",
  },
] as const;

/** Referral data. Different source (GA4), different windows, never added to the answer observation above. */
export const REFERRALS = [
  {
    window: "24 June to 21 September 2026",
    edition: "AI Referral Traffic Study, edition 2",
    sessions: "74",
    note: "Sessions from five declared assistant source labels, this site only.",
  },
  {
    window: "28 May to 26 August 2026",
    edition: "AI Referral Traffic Study, edition 1 (published historical window)",
    sessions: "48",
    note: "Same source rule. Windows overlap by 64 days, so the two figures must not be added or read as a trend.",
  },
] as const;

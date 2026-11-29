// Fact register for /facts/. Every value here is already published on the page named in `source`.
// To change a fact: edit it here, update the source page if needed, and set FACTS_LAST_CHECKED
// to the date you re-read the source. Leave a fact out when two pages disagree on it.

import { AGENCY_ROLE } from "./agency-role";

export const FACTS_LAST_CHECKED = "2026-11-29";

export type Fact = {
  id: string;
  label: string;
  value: string;
  /** Path on this site, or a full URL for a third-party profile. */
  source: string;
  sourceLabel: string;
};

export type FactGroup = { id: string; title: string; note?: string; facts: Fact[] };

export const FACT_GROUPS: FactGroup[] = [
  {
    id: "who",
    title: "Who and where",
    facts: [
      { id: "F01", label: "Name", value: "Sunny Patel", source: "/about/", sourceLabel: "About" },
      {
        id: "F02",
        label: "Role",
        value: "SEO consultant and AI strategist",
        source: "/about/",
        sourceLabel: "About",
      },
      {
        id: "F03",
        label: "Business name",
        value: "Sunny Patel SEO & AI Consultant",
        source: "/",
        sourceLabel: "Home",
      },
      {
        id: "F04",
        label: "Base",
        value: "Reading, Berkshire, United Kingdom",
        source: "/contact/",
        sourceLabel: "Contact",
      },
      {
        id: "F05",
        label: "Experience",
        value: "More than 16 years in SEO",
        source: "/about/",
        sourceLabel: "About",
      },
      {
        id: "F06",
        label: "Works with",
        value: "UK businesses, including local clients in Berkshire",
        source: "/services/",
        sourceLabel: "Services",
      },
    ],
  },
  {
    id: "contact",
    title: "Contact",
    facts: [
      {
        id: "F07",
        label: "Email",
        value: "hello@sunnypatel.co.uk",
        source: "/contact/",
        sourceLabel: "Contact",
      },
      {
        id: "F08",
        label: "Phone",
        value: "07305 523333",
        source: "/contact/",
        sourceLabel: "Contact",
      },
    ],
  },
  {
    id: "offers",
    title: "What is offered",
    note: "Only prices that every page agrees on are listed here. Other prices are on the pages linked.",
    facts: [
      {
        id: "F09",
        label: "First step",
        value: "Free 20-minute SEO diagnosis",
        source: "/contact/",
        sourceLabel: "Contact",
      },
      {
        id: "F10",
        label: "Technical SEO audit",
        value: "£495 for a standard site of up to around 500 pages, no VAT added (not VAT-registered); implementation is scoped separately",
        source: "/services/technical-seo-audit/",
        sourceLabel: "Technical SEO audit",
      },
      {
        id: "F11",
        label: "Other pricing",
        value: "Ranges for consulting, local SEO and monthly work",
        source: "/services/affordable-seo-consultant/",
        sourceLabel: "SEO cost guide",
      },
      {
        id: "F12",
        label: "AI search work",
        value: "AI search optimisation and visibility audits",
        source: "/ai-visibility/",
        sourceLabel: "AI visibility",
      },
    ],
  },
  {
    id: "book",
    title: "Book",
    facts: [
      {
        id: "F13",
        label: "Title",
        value: "Get Your Business Seen Online: A practical guide to websites, SEO and AI search for UK businesses",
        source: "/book/",
        sourceLabel: "Book",
      },
      { id: "F14", label: "Author", value: "Sunny Patel", source: "/book/", sourceLabel: "Book" },
      { id: "F15", label: "Format", value: "Kindle edition", source: "/book/", sourceLabel: "Book" },
      {
        id: "F16",
        label: "Where to buy",
        value: "amazon.co.uk/dp/B0HMPBBK3B",
        source: "https://www.amazon.co.uk/dp/B0HMPBBK3B",
        sourceLabel: "Amazon UK listing",
      },
      {
        id: "F17",
        label: "Sources cited",
        value: "Every source in the book, with link checks",
        source: "/book/sources/",
        sourceLabel: "Book sources",
      },
    ],
  },
  {
    id: "results",
    title: "Client results",
    note: "Client names stay private. Totals count only the sites where that measure grew. A few sites use shorter windows. The proof page shows the caveats.",
    facts: [
      {
        id: "F24",
        label: "Agency client work",
        value: `Led SEO for ${AGENCY_ROLE.sites} client sites at a UK agency with a team. Results measured from ${AGENCY_ROLE.measuredFrom} to ${AGENCY_ROLE.measuredTo}`,
        source: "/proof/#agency-results",
        sourceLabel: "Proof",
      },
      {
        id: "F33",
        label: "Agency role",
        value: `${AGENCY_ROLE.title} at a UK agency from ${AGENCY_ROLE.employedFrom} to ${AGENCY_ROLE.employedTo}`,
        source: "/about/#experience",
        sourceLabel: "About",
      },
      {
        id: "F25",
        label: "AI assistant visits",
        value: "492 to 6,240 across those 16 sites (Google Analytics 4, May to October 2024 vs 2026)",
        source: "/proof/#agency-results",
        sourceLabel: "Proof",
      },
      {
        id: "F26",
        label: "Page one of Google",
        value: "109,502 to 179,497 search terms across the 12 sites where it grew (Search Console, July to September 2025 vs 2026)",
        source: "/proof/#agency-results",
        sourceLabel: "Proof",
      },
      {
        id: "F27",
        label: "Clicks from Google",
        value: "23,275 to 30,574 across the 5 sites where clicks grew (Search Console, July to September 2025 vs 2026)",
        source: "/proof/#agency-results",
        sourceLabel: "Proof",
      },
      {
        id: "F28",
        label: "Top three of Google",
        value: "49,199 to 78,624 search terms across the 10 sites where it grew (Search Console, July to September 2025 vs 2026)",
        source: "/proof/#agency-results",
        sourceLabel: "Proof",
      },
      {
        id: "F29",
        label: "Organic search visits",
        value: "36,971 to 57,875 across the 6 sites where they grew (Google Analytics 4, May to October 2024 vs 2026 on 3 sites, shorter windows on 3)",
        source: "/proof/#agency-results",
        sourceLabel: "Proof",
      },
      {
        id: "F30",
        label: "Google impressions",
        value: "5,010,140 to 8,142,565 across the 4 sites where they grew (Search Console, July to September 2025 vs 2026)",
        source: "/proof/#agency-results",
        sourceLabel: "Proof",
      },
      {
        id: "F31",
        label: "Sites that grew",
        value: "All 16 sites gained AI assistant visits. 14 of 16 grew on at least one Google or Bing search measure. 13 grew on Google alone",
        source: "/proof/#agency-results",
        sourceLabel: "Proof",
      },
      {
        id: "F32",
        label: "Site by site",
        value: "Rounded before and after numbers for each of the 16 sites, by sector",
        source: "/proof/#agency-results-sites",
        sourceLabel: "Proof",
      },
    ],
  },
  {
    id: "profiles",
    title: "Profiles that are mine",
    note: "These are the only third-party profiles linked from this site's structured data as belonging to Sunny Patel or the business.",
    facts: [
      {
        id: "F18",
        label: "LinkedIn",
        value: "linkedin.com/in/sunny-patel-co-uk",
        source: "https://www.linkedin.com/in/sunny-patel-co-uk/",
        sourceLabel: "LinkedIn profile",
      },
      {
        id: "F19",
        label: "Clutch",
        value: "clutch.co/profile/sunny-patel",
        source: "https://clutch.co/profile/sunny-patel",
        sourceLabel: "Clutch profile",
      },
      {
        id: "F20",
        label: "GitHub",
        value: "github.com/sunnyp81",
        source: "https://github.com/sunnyp81",
        sourceLabel: "GitHub profile",
      },
      {
        id: "F21",
        label: "Google Business Profile",
        value: "Reading, Berkshire listing",
        source: "https://maps.google.com/?cid=2292818604572155987",
        sourceLabel: "Google Maps listing",
      },
      {
        id: "F22",
        label: "theorg",
        value: "theorg.com/org/sunnypatel-co-uk",
        source: "https://theorg.com/org/sunnypatel-co-uk",
        sourceLabel: "theorg profile",
      },
      {
        id: "F23",
        label: "Facebook",
        value: "Business page",
        source: "https://www.facebook.com/profile.php?id=61594791483419",
        sourceLabel: "Facebook page",
      },
    ],
  },
];

export const FACT_COUNT = FACT_GROUPS.reduce((n, g) => n + g.facts.length, 0);

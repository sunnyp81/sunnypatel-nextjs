import type { MetadataRoute } from "next";
import { reader } from "@/lib/content";
import lastmod from "@/data/lastmod.json";
import { EXPERIMENTS, lastUpdatedOf } from "@/data/experiments";
import { trackerLastUpdated } from "@/lib/update-monitor-meta";

const SITE_URL = "https://sunnypatel.co.uk";

// Static routes: use a fixed date rather than new Date() to avoid
// telling Google every page changed on every build
const LAST_DEPLOY = new Date("2026-04-09");

// Dates come from src/data/lastmod.json (npm run gen:lastmod); folders without an entry fall back to LAST_DEPLOY.
const lastModOf = (kind: keyof typeof lastmod, slug: string) => {
  const d = (lastmod[kind] as Record<string, string>)[slug];
  return d ? new Date(d) : LAST_DEPLOY;
};

const staticRoutes: MetadataRoute.Sitemap = [
  {
    url: `${SITE_URL}/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "weekly",
    priority: 1.0,
  },
  {
    url: `${SITE_URL}/about/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  // EntityMap v1.0 discovery: the HTML view belongs in the sitemap.
  {
    url: `${SITE_URL}/entitymap.html`,
    lastModified: new Date("2026-11-08"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${SITE_URL}/services/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${SITE_URL}/portfolio/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/blog/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "daily",
    priority: 0.9,
  },
  {
    url: `${SITE_URL}/contact/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "yearly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/proof/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "weekly",
    priority: 0.7,
  },
  // AI visibility cluster
  {
    url: `${SITE_URL}/ai-visibility/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    url: `${SITE_URL}/ai-visibility-consultant/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/geo-agency/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/is-your-brand-visible-in-ai-search/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/ai-visibility/sample-report/`,
    lastModified: new Date("2026-12-14"),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/ai-visibility-results/`,
    lastModified: new Date("2026-08-26"),
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/book/`,
    lastModified: new Date("2026-10-22"),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/facts/`,
    lastModified: new Date("2026-10-22"),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/research/experiments/`,
    lastModified: new Date("2026-11-02"),
    changeFrequency: "weekly",
    priority: 0.6,
  },
  ...EXPERIMENTS.map((e) => ({
    url: `${SITE_URL}/research/experiments/${e.slug}/`,
    lastModified: new Date(lastUpdatedOf(e)),
    changeFrequency: "weekly" as const,
    priority: 0.5,
  })),
  {
    url: `${SITE_URL}/statistics/`,
    lastModified: new Date("2026-10-23"),
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/research/`,
    lastModified: new Date("2026-11-02"),
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/research/data/`,
    lastModified: new Date("2026-11-02"),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/research/methodology/`,
    lastModified: new Date("2026-11-02"),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/research/editorial-policy/`,
    lastModified: new Date("2026-11-02"),
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    url: `${SITE_URL}/book/sources/`,
    lastModified: new Date("2026-10-05"),
    changeFrequency: "monthly",
    priority: 0.5,
  },
  // Tools hub + individual tools
  {
    url: `${SITE_URL}/tools/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "weekly",
    priority: 0.9,
  },
  ...[
    "local-seo-audit",
    "keyword-cannibalisation-checker",
    "gsc-export-coverage",
    "schema-validator",
    "sitemap-generator",
    "llms-txt-generator",
    "meta-description-generator",
  ].map((slug) => ({
    url: `${SITE_URL}/tools/${slug}/`,
    lastModified: new Date("2026-09-30"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  })),
  {
    url: `${SITE_URL}/tools/keyword-scraper/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/serp-preview/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/title-checker/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/faq/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/article/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/local-business/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/product/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/breadcrumb/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/how-to/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/organization/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/person/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/service/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/website/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/job-posting/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/event/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/video/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/review/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/item-list/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/schema-generator/software-application/`,
    lastModified: new Date("2026-09-10"),
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    url: `${SITE_URL}/tools/robots-generator/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/hreflang-generator/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/redirect-checker/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/redirect-map-checker/`,
    lastModified: new Date("2026-11-22"),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/utm-builder/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/seo-roi-calculator/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/seo-prompts/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/keyword-density/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/readability-score/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/internal-links/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/word-counter/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/text-diff/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/website-grader/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/tools/chatgpt-visibility-check/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/tools/ai-visibility-checker/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/tools/speed-checker/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/broken-links/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/ssl-checker/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/og-preview/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tools/review-link/`,
    lastModified: LAST_DEPLOY,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  // privacy-policy and terms-of-use excluded to save crawl budget
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Blog posts: use lastUpdated if available, else published date
  const blogSlugs = await reader.collections.blog.list();
  const blogEntries = await Promise.all(
    blogSlugs.map(async (slug) => {
      const post = await reader.collections.blog.read(slug);
      const date = trackerLastUpdated(slug, post?.lastUpdated) || post?.date;
      return {
        url: `${SITE_URL}/blog/${slug}/`,
        lastModified: date ? new Date(date) : LAST_DEPLOY,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      };
    }),
  );

  // Service pages
  const NOINDEX_SERVICE_SLUGS = new Set([
    "seo-consultant-birmingham",
    "seo-consultant-bradford",
    "seo-consultant-brighton",
    "seo-consultant-cardiff",
    "seo-consultant-devon",
    "seo-consultant-edinburgh",
    "seo-consultant-essex",
    "seo-consultant-glasgow",
    "seo-consultant-harrogate",
    "seo-consultant-leeds",
    "seo-consultant-manchester",
    "seo-consultant-nottingham",
    "seo-consultant-oxford",
    "seo-consultant-preston",
    "seo-consultant-sheffield",
    "seo-consultant-southampton",
    "seo-consultant-surrey",
    "seo-consultant-york",
  ]);

  // Pages with canonicalOverride pointing to another page are excluded from sitemap
  // to avoid diluting the canonical target's authority
  const CANONICAL_OVERRIDE_SLUGS = new Set([
    "local-seo-agency",
    "seo-strategy-consulting-expert-guidance-for-in-house-teams",
  ]);

  const serviceSlugs = await reader.collections.services.list();
  const serviceEntries = serviceSlugs
    .filter(
      (slug) =>
        !NOINDEX_SERVICE_SLUGS.has(slug) && !CANONICAL_OVERRIDE_SLUGS.has(slug),
    )
    .map((slug) => ({
      url: `${SITE_URL}/services/${slug}/`,
      lastModified: lastModOf("services", slug),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  // Portfolio pages
  const portfolioSlugs = await reader.collections.portfolio.list();
  const portfolioEntries = portfolioSlugs.map((slug) => ({
    url: `${SITE_URL}/portfolio/${slug}/`,
    lastModified: lastModOf("portfolio", slug),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Website design cluster
  const websiteDesignSlugs = await reader.collections.websiteDesign.list();
  const websiteDesignEntries = websiteDesignSlugs.map((slug) => ({
    url:
      slug === "website-design"
        ? `${SITE_URL}/website-design/`
        : `${SITE_URL}/website-design/${slug}/`,
    lastModified: lastModOf("website-design", slug),
    changeFrequency: "monthly" as const,
    priority: slug === "website-design" ? 0.9 : 0.8,
  }));

  return [
    ...staticRoutes,
    ...blogEntries,
    ...serviceEntries,
    ...portfolioEntries,
    ...websiteDesignEntries,
  ];
}

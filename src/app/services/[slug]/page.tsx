import React from "react";
import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import { reader } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { ContentPage } from "@/components/content-page";
import { notFound } from "next/navigation";
import { serviceSchema, breadcrumbSchema, schemaGraph } from "@/lib/schema";
import { RelatedServices } from "@/components/related-services";
import { TestimonialGrid } from "@/components/services/TestimonialGrid";
import { ProcessTimeline } from "@/components/services/ProcessTimeline";
import { RiskReversal } from "@/components/services/RiskReversal";
import { WhoForGrid } from "@/components/services/WhoForGrid";
import { CitationChecklist } from "@/components/services/CitationChecklist";
import { CaseStudyCard } from "@/components/services/CaseStudyCard";
import { ReadingCaseProof } from "@/components/reading-case-proof";
import { StatsBar } from "@/components/services/StatsBar";
import { CoverageMap } from "@/components/services/CoverageMap";
import { ServiceMiniCta } from "@/components/services/ServiceMiniCta";
import {
  GlowProcess,
  GlowProcessStep,
  GlowStat,
  GlowStatRow,
  GlowPanel,
  GlowPanelRow,
  GlowChartFigure,
} from "@/components/glow/glow-blocks";
import { AgencyRedFlagScorer, ResourcingPicker } from "@/components/glow/buyer-tools";
import { markdocConfig, MarkdocImage, MarkdocTable } from "@/lib/render-markdoc";
import { ServiceOfferExamples } from "@/components/service-offer-examples";
import { ServiceInlineForm } from "@/components/service-inline-form";
import { NOINDEX_SLUGS, REDIRECTED_SLUGS, hasMarkdownTwin } from "@/lib/service-slugs";


/* ── Conversion data ──────────────────────────────────────── */

const GENERIC_DATA = {
  accent: "var(--brand-ink)",
  testimonials: [
    {
      quote:
        "The SEO work delivered real results: I\u2019m seeing more clicks compared to this time last year in Google Analytics, without having to spend loads on advertising. Super impressed.",
      name: "Dr Shaan Patel",
      role: "Founder, Aatma Aesthetics",
      location: "UK",
    },
    {
      quote:
        "Before working with Sunny, we were getting around 180 organic visits a month. Nine months later we\u2019re at 620 and enquiries from organic have tripled.",
      name: "James W.",
      role: "Director",
      location: "Reading",
    },
    {
      quote:
        "We went from invisible in local pack to ranking in the top 3 for our main service terms within 5 months. The increase in enquiry rate was roughly 3\u00d7.",
      name: "Sarah M.",
      role: "Partner, professional services firm",
      location: "Berkshire",
    },
    {
      quote:
        "Sunny\u2019s topical map approach was unlike any other SEO work we\u2019d had before. Within 6 months we were ranking for terms we\u2019d never appeared for.",
      name: "Tom B.",
      role: "MD, SaaS company",
      location: "Thames Valley",
    },
    {
      quote:
        "The monthly reporting is clear, honest and always tied to actual business outcomes \u2014 not just vanity metrics.",
      name: "Claire H.",
      role: "Director, e-commerce brand",
      location: "Reading",
    },
  ],
  caseStudies: [
    {
      industry: "Professional Services, Reading",
      challenge: "Organic traffic stuck at about 180 visits a month, with only occasional enquiries",
      result: "620 visits/mo and 3\u00d7 monthly enquiries through topical map and content strategy",
      metric: "+244% organic traffic",
      timeline: "9 months",
      accentColor: "var(--brand-ink)",
    },
    {
      industry: "Professional Services",
      challenge: "Not appearing in local pack for core service queries",
      result: "Top-3 local pack positions for main service terms, 3\u00d7 monthly enquiries",
      metric: "3\u00d7 monthly enquiries",
      timeline: "6 months",
      accentColor: "var(--brand-ink)",
    },
  ],
  timeline: [
    {
      phase: "Week 1",
      label: "Discovery & audit",
      description: "Site health, competitor landscape, keyword opportunity mapping",
    },
    {
      phase: "Weeks 2\u20134",
      label: "Strategy & quick wins",
      description: "Prioritised fixes live, 12-month content plan drafted",
    },
    {
      phase: "Month 2\u20133",
      label: "Core implementation",
      description: "Cornerstone pages and supporting content published",
    },
    {
      phase: "Month 4\u20136",
      label: "Review and refine",
      description: "Review query coverage, clicks and implementation priorities",
    },
    {
      phase: "Month 7+",
      label: "Ongoing measurement",
      description: "Review measured outcomes and adjust the content plan",
    },
  ],
  riskPoints: [
    "No minimum contract: monthly rolling, cancel with 30 days notice",
    "You own everything: all content, data, and account access are yours from day one",
    "Monthly reporting: traffic, rankings, and milestone progress every month",
  ],
  yesFor: [
    "Businesses wanting sustainable organic traffic and enquiry growth",
    "Professional services, SaaS, and local businesses with an existing web presence",
    "Founders who want transparent, data-backed reporting",
    "Companies with a 6\u201312 month growth horizon",
  ],
  noFor: [
    "Businesses expecting top rankings within 4\u20136 weeks",
    "New sites with fewer than 10 pages of content",
    "Companies with no capacity to publish or update content",
  ],
  ctaTitle: "Ready to grow your organic traffic?",
  ctaSubtitle:
    "Get in touch for a free assessment of where your SEO stands and what to prioritise, with no obligation.",
};

const SEO_READING_DATA = {
  accent: "var(--brand-ink)",
  testimonials: [
    {
      quote:
        "Before working with Sunny, we were getting around 180 organic visits a month. Nine months later we\u2019re at 620 and enquiries from organic have tripled.",
      name: "James W.",
      role: "Director",
      location: "Reading",
    },
    {
      quote:
        "We went from invisible in local pack to ranking in the top 3 for our main service terms in Reading within 5 months. The increase in enquiry rate was roughly 3\u00d7.",
      name: "Sarah M.",
      role: "Partner, professional services firm",
      location: "Berkshire",
    },
    {
      quote:
        "Sunny\u2019s topical map approach was unlike any other SEO work we\u2019d had before. Within 6 months we were ranking for terms we\u2019d never appeared for.",
      name: "Tom B.",
      role: "MD, SaaS company",
      location: "Thames Valley",
    },
    {
      quote:
        "The monthly reporting is clear, honest and always tied to actual business outcomes \u2014 not just vanity metrics.",
      name: "Claire H.",
      role: "Director, e-commerce brand",
      location: "Reading",
    },
  ],
  caseStudies: [
    {
      industry: "Professional Services, Reading",
      challenge: "Organic traffic stuck at about 180 visits a month, with only occasional enquiries",
      result: "620 visits/mo and 3\u00d7 monthly enquiries through topical map and content strategy",
      metric: "+244% organic traffic",
      timeline: "9 months",
      accentColor: "var(--brand-ink)",
    },
    {
      industry: "Professional Services",
      challenge: "Not appearing in local pack for core service queries across Berkshire",
      result: "Top-3 local pack positions for main service terms, 3\u00d7 monthly enquiries",
      metric: "3\u00d7 monthly enquiries",
      timeline: "6 months",
      accentColor: "var(--brand-ink)",
    },
  ],
  timeline: [
    {
      phase: "Week 1",
      label: "Technical audit + discovery",
      description: "Site health, competitor map, keyword opportunity sizing",
    },
    {
      phase: "Weeks 2\u20134",
      label: "Technical fixes + content plan",
      description: "Prioritised fixes live, 12-month topical map drafted",
    },
    {
      phase: "Month 2\u20133",
      label: "Topical content live",
      description: "Cornerstone pages and supporting content published",
    },
    {
      phase: "Month 4\u20136",
      label: "Review and refine",
      description: "Review local query coverage, clicks and recorded enquiries",
    },
    {
      phase: "Month 7\u20139+",
      label: "Ongoing measurement",
      description: "Review measured outcomes and adjust the content plan",
    },
  ],
  riskPoints: [
    "No minimum contract: monthly rolling, cancel with 30 days notice",
    "You own everything: all content, data, and account access are yours from day one",
    "Monthly reporting: traffic, rankings, local visibility, and milestone progress",
  ],
  yesFor: [
    "Berkshire and Reading local businesses wanting more enquiries",
    "Professional services (law, finance, healthcare, consulting)",
    "Businesses with a 6\u201312 month growth horizon",
    "Founders who want transparency and measurable results",
  ],
  noFor: [
    "Businesses expecting first-page rankings in 4\u20136 weeks",
    "E-commerce stores with sub-12-month commitment windows",
    "Sites with fewer than 10 existing pages of content",
  ],
  ctaTitle: "Stop losing Reading customers to competitors who rank above you",
  ctaSubtitle:
    "Send me your site for a free 20-minute SEO diagnosis. We will discuss your biggest search problem and the next useful step. A full audit and written action plan are separate paid work.",
};

const SEO_LONDON_DATA = {
  accent: "var(--brand-ink)",
  testimonials: [
    {
      quote:
        "Before working with Sunny, we were getting around 180 organic visits a month. Nine months later we\u2019re at 620 and enquiries from organic have tripled.",
      name: "James W.",
      role: "Director",
      location: "Reading",
    },
    {
      quote:
        "Sunny\u2019s topical map approach was unlike any other SEO work we\u2019d had before. Within 6 months we were ranking for terms we\u2019d never appeared for.",
      name: "Tom B.",
      role: "MD, SaaS company",
      location: "Thames Valley",
    },
    {
      quote:
        "The SEO work delivered real results: I\u2019m seeing more clicks compared to this time last year without having to spend loads on advertising.",
      name: "Dr Shaan Patel",
      role: "Founder, Aatma Aesthetics",
      location: "UK",
    },
    {
      quote:
        "The monthly reporting is clear, honest and always tied to actual business outcomes \u2014 not just vanity metrics.",
      name: "Claire H.",
      role: "Director, e-commerce brand",
      location: "Reading",
    },
  ],
  caseStudies: [
    {
      industry: "Professional Services, Reading",
      challenge: "Organic traffic stuck at about 180 visits a month, with only occasional enquiries",
      result: "620 visits/mo and 3\u00d7 monthly enquiries through topical map and content strategy",
      metric: "+244% organic traffic",
      timeline: "9 months",
      accentColor: "var(--brand-ink)",
    },
  ],
  timeline: [
    {
      phase: "Week 1",
      label: "Technical audit + discovery",
      description: "Site health, London competitor landscape, keyword opportunity sizing",
    },
    {
      phase: "Weeks 2\u20134",
      label: "Technical fixes + content plan",
      description: "Priority fixes live, 12-month topical map drafted for your market",
    },
    {
      phase: "Month 2\u20133",
      label: "Topical content live",
      description: "Cornerstone pages and supporting content published",
    },
    {
      phase: "Month 4\u20136",
      label: "Review and refine",
      description: "Review query coverage, clicks and implementation priorities",
    },
    {
      phase: "Month 7\u201312+",
      label: "Ongoing measurement",
      description: "Review London query coverage and adjust the content plan",
    },
  ],
  riskPoints: [
    "No minimum contract: monthly rolling, cancel with 30 days notice",
    "You own everything: all content, data, and account access are yours from day one",
    "Monthly reporting: traffic, rankings, and milestone progress every month",
  ],
  yesFor: [
    "London businesses wanting sustainable organic traffic and enquiry growth",
    "Professional services, fintech, SaaS, legal, and e-commerce companies",
    "Founders and marketing leads who want transparent, data-backed reporting",
    "Companies with a 6\u201312 month growth horizon",
  ],
  noFor: [
    "Businesses expecting top London rankings within 4\u20136 weeks",
    "New sites with fewer than 10 pages of content",
    "Companies with no capacity to publish or update content",
  ],
  ctaTitle: "Ready to compete in London's search results?",
  ctaSubtitle:
    "Get in touch for a free review. I\u2019ll look at your London competitor landscape and show you exactly where the opportunities are.",
};

const AI_SEARCH_DATA = {
  accent: "var(--brand-ink)",
  // Removed pending verified source records and publication permission.
  testimonials: [],
  caseStudies: [],
  timeline: [
    {
      phase: "Week 1",
      label: "Citation baseline audit",
      description: "Agree questions, markets and available platforms; collect baseline observations",
    },
    {
      phase: "After audit",
      label: "Agree implementation",
      description: "Prioritise access and business-information repairs; assign owners and allowance",
    },
    {
      phase: "Agreed delivery period",
      label: "Content improvements",
      description: "Improve relevant answers, passage context and supporting evidence",
    },
    {
      phase: "Agreed repeat schedule",
      label: "Repeat baseline measurement",
      description: "Repeat agreed questions; report citations, omissions and variation",
    },
    {
      phase: "Ongoing review",
      label: "Review and prioritise",
      description: "Review observed citations and entity evidence across platforms",
    },
  ],
  riskPoints: [
    "No minimum contract: monthly rolling, cancel with 30 days notice",
    "You own the structured data and content delivered for your engagement",
    "Reporting scope agreed in writing: platforms, questions, repeat schedule and limitations",
  ],
  yesFor: [
    "B2B SaaS companies with product-led or content-led growth",
    "Professional services with complex buying journeys (consulting, finance, law)",
    "Brands wanting to compare organic search activity with observed AI answers",
    "Teams able to implement or commission a defined improvement plan",
  ],
  noFor: [
    "Projects needing a full production team across multiple markets",
    "Businesses without access or capacity to approve changes",
    "Businesses requiring guaranteed recommendations or citations",
  ],
  ctaTitle: "Want to measure your AI search visibility?",
  ctaSubtitle:
    "Get in touch for a free 20-minute diagnosis of your AI search goals. A measured citation baseline and full audit are separate paid work.",
};

type ConversionData = typeof GENERIC_DATA;

const SEO_TRAINING_DATA: ConversionData = {
  ...GENERIC_DATA,
  testimonials: [],
  caseStudies: [],
  timeline: [
    {
      "phase": "Step 1",
      "label": "Free scoping call",
      "description": "A free 20-minute call starts every engagement"
    },
    {
      "phase": "Step 2",
      "label": "Fixed price agreed",
      "description": "One format, the modules and the price confirmed before any work starts"
    },
    {
      "phase": "Step 3",
      "label": "Tailored preparation",
      "description": "Exercises built from your site and your Search Console data"
    },
    {
      "phase": "Step 4",
      "label": "Live training",
      "description": "Online or on site. The team works on its own pages during the session"
    },
    {
      "phase": "Step 5",
      "label": "Follow-up",
      "description": "A Q&A after a workshop. Set work and feedback across the six-week programme"
    }
  ],
  riskPoints: [
    "Fixed price per team of up to 8 people agreed before any work starts",
    "Free 20-minute scoping call before you commit",
    "Attendees keep the materials and exercise templates"
  ],
  yesFor: [
    "In-house marketing and content teams who will do the SEO work themselves",
    "Developers who work on crawl, indexation and rendering in their own templates",
    "Founders who want one-to-one training on their own site",
    "Teams on WordPress or Shopify who want training inside their own platform"
  ],
  noFor: [
    "Anyone who needs an accredited SEO certificate",
    "People looking for a free or self-paced SEO course",
    "Businesses that want the SEO work done for them"
  ],
  ctaTitle: "Book SEO training for your team",
  ctaSubtitle: "Start with a free 20-minute scoping call. I will recommend one format and confirm the fixed price.",
};

const SPECIFIC_DATA: Record<string, ConversionData> = {
  "seo-training": SEO_TRAINING_DATA,
  "seo-consulting": {
    ...GENERIC_DATA,
    ctaTitle: "Discuss ongoing SEO support",
    ctaSubtitle:
      "Choose whether you need ongoing advice, implementation, a single session or an audit. We will agree the relevant scope and next step before work starts.",
  },
  "seo-consultant-reading": SEO_READING_DATA,
  "seo-consultant-london": SEO_LONDON_DATA,
  "ai-search-optimisation": AI_SEARCH_DATA,
};

const DEFAULT_COVERAGE_MAP_CAPTION = "Towns I cover across Berkshire. Positions approximate.";

const MID_FORM_SLUGS = new Set([
  "freelance-seo-consultant",
  "technical-seo-services",
  "seo-berkshire",
  "seo-wokingham",
  "seo-consultant-reading",
  "seo-bracknell",
  "seo-maidenhead",
  "seo-windsor",
  "seo-slough",
  "seo-newbury",
]);
const COVERAGE_MAP_CAPTIONS: Record<string, string> = {
  "seo-berkshire": DEFAULT_COVERAGE_MAP_CAPTION,
  "seo-consultant-reading": "Towns I cover across Berkshire. Positions approximate. Remote work available UK-wide.",
};

const OFFER_EXAMPLE_KIND = {
  "technical-seo-audit": "technical-audit",
  "content-briefs": "content-brief",
} as const;

const OFFER_FORM_DATA = {
  "seo-agency-review": {
    id: "enquire",
    ctaTitle: "Request an independent review of your SEO agency",
    ctaSubtitle:
      "Share the website, your renewal date and the reports your agency sends. I’ll confirm the scope before paid work starts.",
    trustPoints: [
      "£495 fixed fee for a standard site of up to around 500 pages",
      "Agency reports checked against Search Console and the live site",
      "Delivery within 5 working days after read-only access",
      "Ranked findings, questions for your agency and a 60-minute walkthrough",
      "No obligation to switch or start a retainer",
    ],
    badges: [
      { icon: "clock" as const, label: "5 working days" },
      { icon: "shield" as const, label: "Independent, read-only" },
    ],
    submitLabel: "Request the agency review",
    successMessage:
      "Your agency review enquiry has been received. The next step is to confirm scope and read-only access.",
    offerId: "seo_agency_review_495",
    offerLabel: "£495 independent SEO agency review",
    eventLabel: "seo_agency_review_form",
    messagePlaceholder:
      "Share your website URL, the contract renewal date and what your agency reports each month.",
    formFooterNote: "No payment is taken through this form · Your agency is not contacted",
    operationalNotes: [
      "The next step is scope and read-only access confirmation",
      "Your agency is not told unless you tell them",
    ],
  },
  "white-label-seo": {
    id: "enquire",
    ctaTitle: "Book a white label SEO partner call",
    ctaSubtitle:
      "Tell me about your agency and the clients you want SEO for. Partner pricing is agreed per project before any work starts.",
    trustPoints: [
      "Audits, local SEO, content briefs and technical fixes under your brand",
      "Unbranded reports you can send as your own",
      "Your agency keeps the client relationship",
      "Partner pricing agreed per project",
    ],
    badges: [
      { icon: "clock" as const, label: "Free partner call" },
      { icon: "shield" as const, label: "Unbranded delivery" },
    ],
    submitLabel: "Book a partner call",
    successMessage:
      "Your white label enquiry has been received. The next step is a free partner call.",
    offerId: "white_label_partner_call",
    offerLabel: "White label SEO partner call",
    eventLabel: "white_label_seo_form",
    messagePlaceholder:
      "Share your agency website, the services you offer and the SEO work your clients ask for.",
    formFooterNote: "No payment is taken through this form · Pricing is agreed per project",
    operationalNotes: [
      "The next step is a free partner call",
      "Pricing and scope are agreed before any work starts",
    ],
  },
  "seo-training": {
    id: "enquire",
    ctaTitle: "Book SEO training for your team",
    ctaSubtitle:
      "Start with a free 20-minute scoping call. I will recommend one format and confirm the fixed price.",
    trustPoints: [
      "Half-day workshop £750 or full-day workshop £1,250",
      "Six-week team programme £2,500",
      "Fixed price per team of up to 8 people",
      "Online anywhere in the UK or on site",
      "Attendees keep the materials and exercise templates",
    ],
    badges: [
      { icon: "clock" as const, label: "Free 20-minute scoping call" },
      { icon: "shield" as const, label: "Fixed price agreed first" },
    ],
    submitLabel: "Book a scoping call",
    successMessage:
      "Your SEO training enquiry has been received. The next step is a free 20-minute scoping call.",
    offerId: "seo_training_scoping_call",
    offerLabel: "SEO training scoping call",
    eventLabel: "seo_training_form",
    messagePlaceholder:
      "Share your website, how many people will attend and which format you are considering.",
    formFooterNote: "No payment is taken through this form · The price is agreed before any work starts",
    operationalNotes: [
      "The next step is a free 20-minute scoping call",
      "Format and price are confirmed before work starts",
    ],
  },
  "technical-seo-audit": {
    id: "enquire",
    ctaTitle: "Request the £495 technical SEO audit",
    ctaSubtitle:
      "Share the website and the main technical problem. I’ll confirm whether the standard scope fits before paid work starts.",
    trustPoints: [
      "£495 for a standard site of up to around 500 pages",
      "Technical, content and AI-search checks in one audit",
      "Delivery within 5 working days after access",
      "Written report, prioritised spreadsheet and 60-minute walkthrough",
      "Implementation scoped separately if needed",
    ],
    badges: [
      { icon: "clock" as const, label: "5 working days" },
      { icon: "shield" as const, label: "One-off audit" },
    ],
    submitLabel: "Request the £495 audit",
    successMessage:
      "Your technical SEO audit enquiry has been received. The next step is to confirm scope and access.",
    offerId: "technical_seo_audit_495",
    offerLabel: "£495 technical SEO audit",
    eventLabel: "technical_seo_audit_form",
    messagePlaceholder:
      "Share your website URL, the main technical problem and any recent migration or redesign.",
    formFooterNote: "No payment is taken through this form · Scope and access are confirmed first",
    operationalNotes: [
      "The next step is scope and access confirmation",
      "Implementation is scoped separately",
    ],
  },
  "content-briefs": {
    id: "enquire",
    ctaTitle: "Enquire about one £150 content brief",
    ctaSubtitle:
      "Share the topic, current URL if one exists and intended reader. I’ll confirm the inputs and scope before work starts.",
    trustPoints: [
      "One brief £150",
      "10 briefs £1,200 or 25 briefs £2,500",
      "Delivery in 2–3 working days per brief after inputs",
      "Feedback and revision handling agreed before work",
    ],
    badges: [
      { icon: "clock" as const, label: "2–3 working days per brief" },
      { icon: "shield" as const, label: "Scope agreed first" },
    ],
    submitLabel: "Enquire about one brief",
    successMessage:
      "Your content brief enquiry has been received. The next step is to confirm the target and required inputs.",
    offerId: "content_brief_150",
    offerLabel: "£150 SEO content brief",
    eventLabel: "content_brief_form",
    messagePlaceholder:
      "Share the topic, current URL if one exists, intended reader and any required source material.",
    formFooterNote: "No payment is taken through this form · Feedback and revisions are discussed before work",
    operationalNotes: [
      "The next step is target and input confirmation",
      "Batch timing is agreed before work starts",
    ],
  },
} as const;

const OFFER_HEADER_DATA = {
  "seo-agency-review": {
    badges: ["£495 fixed fee", "5 working days after access", "60-minute walkthrough"],
    ctaHref: "#enquire",
    ctaLabel: "Request the agency review",
    ctaMeta: "Read-only access · Your agency is not contacted",
    ctaOffer: "seo_agency_review_495",
  },
  "white-label-seo": {
    badges: ["Unbranded delivery", "You keep the client", "Partner pricing per project"],
    ctaHref: "#enquire",
    ctaLabel: "Book a partner call",
    ctaMeta: "Free call · Audits, local SEO, briefs and fixes",
    ctaOffer: "white_label_partner_call",
  },
  "seo-training": {
    badges: ["Half day £750", "Full day £1,250", "Six weeks £2,500"],
    ctaHref: "#enquire",
    ctaLabel: "Book a scoping call",
    ctaMeta: "Free 20-minute call · Teams of up to 8 · Online or on site",
    ctaOffer: "seo_training_scoping_call",
  },
  "technical-seo-audit": {
    badges: ["£495 fixed fee", "5 working days after access", "60-minute walkthrough"],
    ctaHref: "#enquire",
    ctaLabel: "Request the £495 audit",
    ctaMeta: "Standard sites up to around 500 pages",
    ctaOffer: "technical_seo_audit_495",
  },
  "content-briefs": {
    badges: ["One brief £150", "10 briefs £1,200", "2–3 working days per brief"],
    ctaHref: "#enquire",
    ctaLabel: "Enquire about one £150 brief",
    ctaMeta: "Scope and feedback agreed first",
    ctaOffer: "content_brief_150",
  },
} as const;

/* ── Split rendered Markdoc tree at H2 boundaries ───────── */

function buildSections(
  rawContent: unknown,
  convData: ConversionData,
  slug: string,
  coverageMap = false
) {
  // Transform the full document first (requires the real Node instance),
  // then split the resulting plain RenderableTree objects at h2 headings.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const node = (rawContent as any)?.node ?? rawContent;
  const transformed = Markdoc.transform(node, markdocConfig);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const allBlocks: RenderableTreeNode[] = (transformed as any)?.children ?? [];
  const wrapper = transformed; // keep name/attributes from the document tag

  // Split allBlocks at h2 tags
  const groups: RenderableTreeNode[][] = [];
  let current: RenderableTreeNode[] = [];

  for (const block of allBlocks) {
    if (
      block &&
      typeof block === "object" &&
      !Array.isArray(block) &&
      (block as { name?: string }).name === "h2" &&
      current.length > 0
    ) {
      groups.push(current);
      current = [block];
    } else {
      current.push(block);
    }
  }
  if (current.length > 0) groups.push(current);

  const n = groups.length;

  // Render each chunk via renderers.react (RenderableTree is plain objects — safe to spread)
  const rendered = groups.map((g) =>
    Markdoc.renderers.react(
      { ...(wrapper as object), children: g } as RenderableTreeNode,
      React,
      {
        components: {
          ServiceMiniCta,
          GlowProcess,
          GlowProcessStep,
          GlowStat,
          GlowStatRow,
          GlowPanel,
          GlowPanelRow,
          GlowChartFigure,
          AgencyRedFlagScorer,
          ResourcingPicker,
          MarkdocImage,
          MarkdocTable,
        },
      }
    )
  );

  const offerExampleKind = OFFER_EXAMPLE_KIND[slug as keyof typeof OFFER_EXAMPLE_KIND];
  if (offerExampleKind) {
    return rendered.map((content, i) => ({
      content,
      after: i === 1 ? <ServiceOfferExamples kind={offerExampleKind} /> : undefined,
    }));
  }

  // Injection positions — spread components across the content
  const pos = {
    statsBar: 0,
    testimonials: Math.max(1, Math.floor(n * 0.25)),
    caseStudies: Math.max(2, Math.floor(n * 0.4)),
    timeline: Math.max(3, Math.floor(n * 0.55)),
    risk: Math.max(4, Math.floor(n * 0.7)),
    whoFor: n - 1,
  };

  // Deduplicate — if two land on same index, push later one down
  if (pos.testimonials <= pos.statsBar) pos.testimonials = pos.statsBar + 1;
  if (pos.caseStudies <= pos.testimonials) pos.caseStudies = pos.testimonials + 1;
  if (pos.timeline <= pos.caseStudies) pos.timeline = pos.caseStudies + 1;
  if (pos.risk <= pos.timeline) pos.risk = pos.timeline + 1;
  pos.whoFor = Math.max(pos.risk + 1, n - 1);

  const injections: Record<number, React.ReactNode> = {
    [pos.statsBar]: (
      <>
        {slug !== "seo-training" && <StatsBar />}
        {slug === "seo-consultant-reading" && <ReadingCaseProof />}
        {coverageMap && (
          <CoverageMap caption={COVERAGE_MAP_CAPTIONS[slug] ?? DEFAULT_COVERAGE_MAP_CAPTION} />
        )}
        {MID_FORM_SLUGS.has(slug) && (
          <div className="mt-10"><ServiceInlineForm compact eventLabel="service_mid_form" /></div>
        )}
      </>
    ),
    [pos.testimonials]: (
      convData.testimonials.length > 0 ? <TestimonialGrid testimonials={convData.testimonials} /> : null
    ),
    [pos.caseStudies]: convData.caseStudies.length > 0 ? (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {convData.caseStudies.map((cs) => (
          <CaseStudyCard key={cs.industry} {...cs} />
        ))}
      </div>
    ) : null,
    [pos.timeline]: (
      <ProcessTimeline steps={convData.timeline} accentColor={convData.accent} />
    ),
    [pos.risk]: (
      <>
        <RiskReversal points={convData.riskPoints} accentColor={convData.accent} />
        {slug === "ai-search-optimisation" && <CitationChecklist />}
      </>
    ),
    [pos.whoFor]: (
      <WhoForGrid
        yesItems={convData.yesFor}
        noItems={
          slug === "seo-migration-consultant"
            ? convData.noFor.filter((item) => !item.startsWith("New sites with fewer than 10 pages"))
            : convData.noFor
        }
      />
    ),
  };

  return rendered.map((content, i) => ({
    content,
    after: injections[i],
  }));
}

/* ── Page ──────────────────────────────────────────────────── */

export async function generateStaticParams() {
  const slugs = await reader.collections.services.list();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await reader.collections.services.read(slug);
  if (!service) return {};
  const meta = buildMetadata({
    title: service.metaTitle || service.title,
    description: service.description,
    ogImage: service.ogImage,
    path: service.canonicalOverride || `/services/${slug}`,
  });
  const markdown = !service.canonicalOverride && hasMarkdownTwin(slug);
  return {
    ...meta,
    ...(markdown && {
      alternates: {
        ...meta.alternates,
        types: { "text/markdown": `https://sunnypatel.co.uk/services/${slug}/index.md` },
      },
    }),
    ...(NOINDEX_SLUGS.has(slug) && { robots: { index: false, follow: true } }),
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await reader.collections.services.read(slug);
  if (!service) notFound();

  const [rawContent, allServices] = await Promise.all([
    service.content(),
    reader.collections.services.all(),
  ]);

  const serviceSummaries = allServices
    .filter((s) => !REDIRECTED_SLUGS.has(s.slug))
    .map((s) => ({
      slug: s.slug,
      title: s.entry.title,
      subtitle: s.entry.subtitle,
      description: s.entry.description,
    }));

  const convData = SPECIFIC_DATA[slug] ?? GENERIC_DATA;
  const sections = buildSections(rawContent, convData, slug, service.coverageMap);
  const usesServiceSpecificOffer = slug in OFFER_EXAMPLE_KIND || slug in OFFER_FORM_DATA;
  const offerForm = OFFER_FORM_DATA[slug as keyof typeof OFFER_FORM_DATA];
  const offerHeader = OFFER_HEADER_DATA[slug as keyof typeof OFFER_HEADER_DATA];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: schemaGraph(
            serviceSchema({
              name: service.title,
              description: service.description,
              slug,
              ...(["ai-search-optimisation", "seo-consulting"].includes(slug) && { dateModified: "2026-10-03" }),
              ...(slug === "seo-training" && { dateModified: "2026-11-02" }),
            }),
            breadcrumbSchema([
              { name: "Home", url: "https://sunnypatel.co.uk/" },
              { name: "Services", url: "https://sunnypatel.co.uk/services/" },
              {
                name: service.title,
                url: `https://sunnypatel.co.uk/services/${slug}/`,
              },
            ])
          ),
        }}
      />
      <ContentPage
        h1={service.h1 || service.title}
        subtitle={service.subtitle}
        serviceHeroImage={service.heroImage || undefined}
        serviceHeroImageAlt={service.heroImageAlt || service.h1 || service.title}
        badge="Services"
        backHref="/services"
        backLabel="All Services"
        breadcrumbItems={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        showCta={!usesServiceSpecificOffer}
        showStickyCta={!usesServiceSpecificOffer}
        isService={true}
        serviceHeaderBadges={offerHeader?.badges}
        serviceHeaderCtaHref={offerHeader?.ctaHref ?? (usesServiceSpecificOffer ? undefined : "#enquire")}
        serviceHeaderCtaLabel={offerHeader?.ctaLabel}
        serviceHeaderCtaMeta={offerHeader?.ctaMeta}
        serviceHeaderCtaOffer={offerHeader?.ctaOffer}
        ctaTitle={convData.ctaTitle}
        ctaSubtitle={convData.ctaSubtitle}
        qualifyEnquiry={slug === "seo-consulting"}
        sections={sections}
        afterContent={
          <>
            {offerForm && <ServiceInlineForm {...offerForm} />}
            <RelatedServices
              currentSlug={slug}
              allServices={serviceSummaries}
            />
          </>
        }
      />
    </>
  );
}

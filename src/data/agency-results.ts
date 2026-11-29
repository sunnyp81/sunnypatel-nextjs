// Client results from SEO work Sunny led at a UK agency, May 2024 to October 2026.
// Generated from the private master record (data pulled 2 Nov 2026). Do not edit by hand.
// Client names and the agency name stay private. Totals count only sites where that measure grew.
// Per-site numbers are rounded.

export const AGENCY_RESULTS_PULLED = "2026-11-02";

export const AGENCY_TOTALS = [
  {
    label: "Visits from AI assistants",
    before: 492,
    after: 6240,
    sites: "all 16 sites",
    window: "May to October 2024 vs May to October 2026 on 13 sites, shorter windows on 3, Google Analytics 4",
  },
  {
    label: "Search terms on page one of Google",
    before: 109502,
    after: 179497,
    sites: "12 of 16 sites",
    window: "July to September 2025 vs July to September 2026, one site from October 2025, Search Console",
  },
  {
    label: "Search terms in Google's top three",
    before: 49199,
    after: 78624,
    sites: "10 of 16 sites",
    window: "July to September 2025 vs July to September 2026, one site from October 2025, Search Console",
  },
  {
    label: "Organic search visits",
    before: 36971,
    after: 57875,
    sites: "6 of 16 sites",
    window: "May to October 2024 vs May to October 2026 on 3 sites, shorter windows on 3, Google Analytics 4",
  },
  {
    label: "Clicks from Google",
    before: 23275,
    after: 30574,
    sites: "5 of 16 sites",
    window: "July to September 2025 vs July to September 2026, one site from October 2025, Search Console",
  },
  {
    label: "Google impressions",
    before: 5010140,
    after: 8142565,
    sites: "4 of 16 sites",
    window: "July to September 2025 vs July to September 2026, one site from October 2025, Search Console",
  },
];

export type AgencySite = {
  sector: string;
  lines: { measure: string; value: string; window: string }[];
  note: string;
};

export const AGENCY_SITES: AgencySite[] = [
  {
    "sector": "Specialist contractor",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "0 to about 50",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "All website visits, every channel",
        "value": "about 1,500 to 7,900",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Organic search visits",
        "value": "about 1,100 to 5,400",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Clicks from Google",
        "value": "about 450 to 2,100",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms on page one of Google",
        "value": "about 1,300 to 4,100",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms in Google's top three",
        "value": "about 820 to 2,100",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Google impressions",
        "value": "about 241,000 to 404,000",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms the site appears for",
        "value": "about 5,300 to 8,100",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": ""
  },
  {
    "sector": "Sector not shown",
    "lines": [
      {
        "measure": "All website visits, every channel",
        "value": "about 810 to 930",
        "window": "October to December 2025 vs August to October 2026, Google Analytics 4"
      },
      {
        "measure": "Organic search visits",
        "value": "about 400 to 720",
        "window": "October to December 2025 vs August to October 2026, Google Analytics 4"
      },
      {
        "measure": "Clicks from Google",
        "value": "310 to about 1,000",
        "window": "October to December 2025 vs July to September 2026, Search Console"
      },
      {
        "measure": "Search terms on page one of Google",
        "value": "about 350 to 800",
        "window": "October to December 2025 vs July to September 2026, Search Console"
      },
      {
        "measure": "Search terms in Google's top three",
        "value": "110 to about 240",
        "window": "October to December 2025 vs July to September 2026, Search Console"
      },
      {
        "measure": "Google impressions",
        "value": "about 14,800 to 31,400",
        "window": "October to December 2025 vs July to September 2026, Search Console"
      },
      {
        "measure": "Search terms the site appears for",
        "value": "about 810 to 1,500",
        "window": "October to December 2025 vs July to September 2026, Search Console"
      }
    ],
    "note": "Some lines compare different months of the year. Season plays a part in those lines."
  },
  {
    "sector": "Healthcare clinic",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "about 60 to 1,000",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "All website visits, every channel",
        "value": "about 111,000 to 118,000",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Clicks from Google",
        "value": "about 15,500 to 19,100",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms on page one of Google",
        "value": "about 12,900 to 33,200",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms in Google's top three",
        "value": "about 6,900 to 16,700",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Google impressions",
        "value": "about 2.0 million to 4.8 million",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms the site appears for",
        "value": "about 31,300 to 41,500",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": "Not listed: organic search visits. It did not rise by 5% or more or the site had no comparable data."
  },
  {
    "sector": "Waste services company",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "2 to about 410",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "All website visits, every channel",
        "value": "about 24,400 to 27,400",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Clicks from Google",
        "value": "about 5,900 to 6,400",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms on page one of Google",
        "value": "about 5,700 to 8,400",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms in Google's top three",
        "value": "about 2,400 to 3,100",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms the site appears for",
        "value": "about 18,700 to 20,600",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Clicks from Bing",
        "value": "about 350 to 450",
        "window": "July to September 2025 vs 2026, Bing Webmaster Tools"
      }
    ],
    "note": "Not listed: organic search visits. It did not rise by 5% or more or the site had no comparable data."
  },
  {
    "sector": "Second site, sector not shown",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "about 60 to 260",
        "window": "April to June 2026 vs August to October 2026, Google Analytics 4"
      },
      {
        "measure": "All website visits, every channel",
        "value": "about 5,400 to 9,200",
        "window": "April to June 2026 vs August to October 2026, Google Analytics 4"
      },
      {
        "measure": "Organic search visits",
        "value": "about 1,600 to 3,200",
        "window": "April to June 2026 vs August to October 2026, Google Analytics 4"
      },
      {
        "measure": "Clicks from Google",
        "value": "about 1,100 to 1,900",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms on page one of Google",
        "value": "about 340 to 830",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms in Google's top three",
        "value": "about 140 to 220",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Clicks from Bing",
        "value": "about 50 to 100",
        "window": "July to September 2025 vs 2026, Bing Webmaster Tools"
      }
    ],
    "note": "Some lines compare different months of the year. Season plays a part in those lines."
  },
  {
    "sector": "Vehicle listings site",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "4 to about 470",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Search terms on page one of Google",
        "value": "about 17,700 to 21,800",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms in Google's top three",
        "value": "about 4,500 to 5,400",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Google impressions",
        "value": "about 2.7 million to 2.9 million",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms the site appears for",
        "value": "about 33,700 to 40,300",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Clicks from Bing",
        "value": "about 1,400 to 1,600",
        "window": "July to September 2025 vs 2026, Bing Webmaster Tools"
      }
    ],
    "note": "Not listed: clicks from Google and organic search visits. They did not rise by 5% or more or the site had no comparable data."
  },
  {
    "sector": "Hotel",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "2 to about 1,500",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "All website visits, every channel",
        "value": "about 16,100 to 21,200",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Organic search visits",
        "value": "about 12,700 to 14,200",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Search terms on page one of Google",
        "value": "about 1,400 to 2,000",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms in Google's top three",
        "value": "about 500 to 740",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": "Not listed: clicks from Google. It did not rise by 5% or more or the site had no comparable data."
  },
  {
    "sector": "Financial services firm",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "5 to about 110",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "All website visits, every channel",
        "value": "about 28,500 to 63,700",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Organic search visits",
        "value": "about 10,700 to 20,200",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Search terms the site appears for",
        "value": "about 11,800 to 12,900",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": "Not listed: clicks from Google. It did not rise by 5% or more or the site had no comparable data."
  },
  {
    "sector": "Second healthcare clinic",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "about 40 to 530",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Search terms on page one of Google",
        "value": "about 35,700 to 62,500",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms in Google's top three",
        "value": "about 26,100 to 40,500",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms the site appears for",
        "value": "about 58,000 to 76,700",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": "Clicks or organic visits fell on this site over the same period. The lines above are the measures that grew."
  },
  {
    "sector": "Second financial services firm",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "about 230 to 660",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Search terms on page one of Google",
        "value": "about 7,900 to 15,600",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms in Google's top three",
        "value": "about 3,700 to 5,100",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms the site appears for",
        "value": "about 28,500 to 38,500",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": "Clicks or organic visits fell on this site over the same period. The lines above are the measures that grew."
  },
  {
    "sector": "Engineering services company",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "15 to about 300",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Search terms on page one of Google",
        "value": "about 14,500 to 17,600",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms in Google's top three",
        "value": "about 4,000 to 4,500",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Search terms the site appears for",
        "value": "about 30,800 to 38,300",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": "Clicks or organic visits fell on this site over the same period. The lines above are the measures that grew."
  },
  {
    "sector": "Property company",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "8 to about 100",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Search terms on page one of Google",
        "value": "about 2,000 to 2,300",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "measure": "Clicks from Bing",
        "value": "about 220 to 240",
        "window": "July to September 2025 vs 2026, Bing Webmaster Tools"
      }
    ],
    "note": "Clicks or organic visits fell on this site over the same period. The lines above are the measures that grew."
  },
  {
    "sector": "Transport company",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "2 to about 260",
        "window": "May to September 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "All website visits, every channel",
        "value": "about 13,800 to 27,500",
        "window": "May to September 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Organic search visits",
        "value": "about 10,500 to 14,100",
        "window": "May to September 2024 vs 2026, Google Analytics 4"
      }
    ],
    "note": "Not listed: clicks from Google. It did not rise by 5% or more or the site had no comparable data."
  },
  {
    "sector": "Third healthcare clinic",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "7 to about 230",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Search terms on page one of Google",
        "value": "about 9,500 to 10,500",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": "Clicks or organic visits fell on this site over the same period. The lines above are the measures that grew."
  },
  {
    "sector": "Third financial services firm",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "14 to about 120",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "measure": "Clicks from Bing",
        "value": "about 130 to 170",
        "window": "July to September 2025 vs 2026, Bing Webmaster Tools"
      }
    ],
    "note": "Clicks or organic visits fell on this site over the same period. The lines above are the measures that grew."
  },
  {
    "sector": "Security company",
    "lines": [
      {
        "measure": "Visits from AI assistants",
        "value": "about 40 to 260",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      }
    ],
    "note": "Clicks or organic visits fell on this site over the same period. The lines above are the measures that grew."
  }
];

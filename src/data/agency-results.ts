// Client results from SEO work Sunny led at a UK agency, May 2024 to October 2026.
// Generated from the private master record (data pulled 2 Nov 2026). Do not edit by hand.
// Client names and the agency name stay private. Totals count only sites where that measure grew.
// Per-site numbers are rounded to the nearest ten, hundred or thousand.

export const AGENCY_RESULTS_PULLED = "2026-11-02";

export const AGENCY_TOTALS = [
  {
    key: "ai",
    label: "Visits from AI assistants",
    before: 492,
    after: 6240,
    sites: "all 16 sites",
    window: "May to October 2024 vs May to October 2026 on 13 sites, shorter windows on 3, Google Analytics 4",
  },
  {
    key: "page1",
    label: "Search terms on page one of Google",
    before: 109502,
    after: 179497,
    sites: "12 of 16 sites",
    window: "July to September 2025 vs July to September 2026, one site from October 2025, Search Console",
  },
  {
    key: "top3",
    label: "Search terms in Google's top three",
    before: 49199,
    after: 78624,
    sites: "10 of 16 sites",
    window: "July to September 2025 vs July to September 2026, one site from October 2025, Search Console",
  },
  {
    key: "organic",
    label: "Organic search visits",
    before: 36971,
    after: 57875,
    sites: "6 of 16 sites",
    window: "May to October 2024 vs May to October 2026 on 3 sites, shorter windows on 3, Google Analytics 4",
  },
  {
    key: "clicks",
    label: "Clicks from Google",
    before: 23275,
    after: 30574,
    sites: "5 of 16 sites",
    window: "July to September 2025 vs July to September 2026, one site from October 2025, Search Console",
  },
  {
    key: "impressions",
    label: "Google impressions",
    before: 5010140,
    after: 8142565,
    sites: "4 of 16 sites",
    window: "July to September 2025 vs July to September 2026, one site from October 2025, Search Console",
  },
];

export type AgencySite = {
  sector: string;
  /** Measure key drawn first on the chart. Empty when the site is not on the chart. */
  lead: string;
  lines: { key: string; measure: string; before: number; after: number; beforeText: string; afterText: string; times: string; from: string; to: string; source: string; window: string }[];
  note: string;
};

export const AGENCY_SITES: AgencySite[] = [
  {
    "sector": "Specialist contractor",
    "lead": "organic",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 0,
        "after": 50,
        "beforeText": "0",
        "afterText": "50",
        "times": "",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "all",
        "measure": "All website visits, every channel",
        "before": 1500,
        "after": 7900,
        "beforeText": "1,500",
        "afterText": "7,900",
        "times": "5.3",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "organic",
        "measure": "Organic search visits",
        "before": 1100,
        "after": 5400,
        "beforeText": "1,100",
        "afterText": "5,400",
        "times": "4.8",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "clicks",
        "measure": "Clicks from Google",
        "before": 450,
        "after": 2100,
        "beforeText": "450",
        "afterText": "2,100",
        "times": "4.7",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "page1",
        "measure": "Search terms on page one of Google",
        "before": 1300,
        "after": 4100,
        "beforeText": "1,300",
        "afterText": "4,100",
        "times": "3.0",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "top3",
        "measure": "Search terms in Google's top three",
        "before": 820,
        "after": 2100,
        "beforeText": "820",
        "afterText": "2,100",
        "times": "2.5",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "impressions",
        "measure": "Google impressions",
        "before": 241000,
        "after": 404000,
        "beforeText": "241,000",
        "afterText": "404,000",
        "times": "1.7",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "terms",
        "measure": "Search terms the site appears for",
        "before": 5300,
        "after": 8100,
        "beforeText": "5,300",
        "afterText": "8,100",
        "times": "1.5",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": ""
  },
  {
    "sector": "Sector not shown",
    "lead": "",
    "lines": [
      {
        "key": "all",
        "measure": "All website visits, every channel",
        "before": 810,
        "after": 930,
        "beforeText": "810",
        "afterText": "930",
        "times": "1.1",
        "from": "Oct to Dec 2025",
        "to": "Aug to Oct 2026",
        "source": "Google Analytics 4",
        "window": "October to December 2025 vs August to October 2026, Google Analytics 4"
      },
      {
        "key": "organic",
        "measure": "Organic search visits",
        "before": 400,
        "after": 720,
        "beforeText": "400",
        "afterText": "720",
        "times": "1.8",
        "from": "Oct to Dec 2025",
        "to": "Aug to Oct 2026",
        "source": "Google Analytics 4",
        "window": "October to December 2025 vs August to October 2026, Google Analytics 4"
      },
      {
        "key": "clicks",
        "measure": "Clicks from Google",
        "before": 310,
        "after": 1000,
        "beforeText": "310",
        "afterText": "1,000",
        "times": "3.4",
        "from": "Oct to Dec 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "October to December 2025 vs July to September 2026, Search Console"
      },
      {
        "key": "page1",
        "measure": "Search terms on page one of Google",
        "before": 350,
        "after": 800,
        "beforeText": "350",
        "afterText": "800",
        "times": "2.3",
        "from": "Oct to Dec 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "October to December 2025 vs July to September 2026, Search Console"
      },
      {
        "key": "top3",
        "measure": "Search terms in Google's top three",
        "before": 110,
        "after": 240,
        "beforeText": "110",
        "afterText": "240",
        "times": "2.2",
        "from": "Oct to Dec 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "October to December 2025 vs July to September 2026, Search Console"
      },
      {
        "key": "impressions",
        "measure": "Google impressions",
        "before": 14800,
        "after": 31400,
        "beforeText": "14,800",
        "afterText": "31,400",
        "times": "2.1",
        "from": "Oct to Dec 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "October to December 2025 vs July to September 2026, Search Console"
      },
      {
        "key": "terms",
        "measure": "Search terms the site appears for",
        "before": 810,
        "after": 1500,
        "beforeText": "810",
        "afterText": "1,500",
        "times": "1.9",
        "from": "Oct to Dec 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "October to December 2025 vs July to September 2026, Search Console"
      }
    ],
    "note": "Some lines compare different months of the year. Season plays a part in those lines. AI assistant visits are left off this card because the count is under 30."
  },
  {
    "sector": "Healthcare clinic",
    "lead": "ai",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 60,
        "after": 1000,
        "beforeText": "60",
        "afterText": "1,000",
        "times": "",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "all",
        "measure": "All website visits, every channel",
        "before": 111000,
        "after": 118000,
        "beforeText": "111,000",
        "afterText": "118,000",
        "times": "1.1",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "clicks",
        "measure": "Clicks from Google",
        "before": 15500,
        "after": 19100,
        "beforeText": "15,500",
        "afterText": "19,100",
        "times": "1.2",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "page1",
        "measure": "Search terms on page one of Google",
        "before": 12900,
        "after": 33200,
        "beforeText": "12,900",
        "afterText": "33,200",
        "times": "2.6",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "top3",
        "measure": "Search terms in Google's top three",
        "before": 6900,
        "after": 16700,
        "beforeText": "6,900",
        "afterText": "16,700",
        "times": "2.4",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "impressions",
        "measure": "Google impressions",
        "before": 2000000,
        "after": 4800000,
        "beforeText": "2.0 million",
        "afterText": "4.8 million",
        "times": "2.4",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "terms",
        "measure": "Search terms the site appears for",
        "before": 31300,
        "after": 41500,
        "beforeText": "31,300",
        "afterText": "41,500",
        "times": "1.3",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": "Not listed: organic search visits. It did not rise by 5% or more or the site had no comparable data."
  },
  {
    "sector": "Waste services company",
    "lead": "page1",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 2,
        "after": 410,
        "beforeText": "2",
        "afterText": "410",
        "times": "",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "all",
        "measure": "All website visits, every channel",
        "before": 24400,
        "after": 27400,
        "beforeText": "24,400",
        "afterText": "27,400",
        "times": "1.1",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "clicks",
        "measure": "Clicks from Google",
        "before": 5900,
        "after": 6400,
        "beforeText": "5,900",
        "afterText": "6,400",
        "times": "1.1",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "page1",
        "measure": "Search terms on page one of Google",
        "before": 5700,
        "after": 8400,
        "beforeText": "5,700",
        "afterText": "8,400",
        "times": "1.5",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "top3",
        "measure": "Search terms in Google's top three",
        "before": 2400,
        "after": 3100,
        "beforeText": "2,400",
        "afterText": "3,100",
        "times": "1.3",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "terms",
        "measure": "Search terms the site appears for",
        "before": 18700,
        "after": 20600,
        "beforeText": "18,700",
        "afterText": "20,600",
        "times": "1.1",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "bing",
        "measure": "Clicks from Bing",
        "before": 350,
        "after": 450,
        "beforeText": "350",
        "afterText": "450",
        "times": "1.3",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Bing Webmaster Tools",
        "window": "July to September 2025 vs 2026, Bing Webmaster Tools"
      }
    ],
    "note": "Not listed: organic search visits. It did not rise by 5% or more or the site had no comparable data."
  },
  {
    "sector": "Second site, sector not shown",
    "lead": "",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 60,
        "after": 260,
        "beforeText": "60",
        "afterText": "260",
        "times": "",
        "from": "Apr to Jun 2026",
        "to": "Aug to Oct 2026",
        "source": "Google Analytics 4",
        "window": "April to June 2026 vs August to October 2026, Google Analytics 4"
      },
      {
        "key": "all",
        "measure": "All website visits, every channel",
        "before": 5400,
        "after": 9200,
        "beforeText": "5,400",
        "afterText": "9,200",
        "times": "1.7",
        "from": "Apr to Jun 2026",
        "to": "Aug to Oct 2026",
        "source": "Google Analytics 4",
        "window": "April to June 2026 vs August to October 2026, Google Analytics 4"
      },
      {
        "key": "organic",
        "measure": "Organic search visits",
        "before": 1600,
        "after": 3200,
        "beforeText": "1,600",
        "afterText": "3,200",
        "times": "2.0",
        "from": "Apr to Jun 2026",
        "to": "Aug to Oct 2026",
        "source": "Google Analytics 4",
        "window": "April to June 2026 vs August to October 2026, Google Analytics 4"
      },
      {
        "key": "clicks",
        "measure": "Clicks from Google",
        "before": 1100,
        "after": 1900,
        "beforeText": "1,100",
        "afterText": "1,900",
        "times": "1.7",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "page1",
        "measure": "Search terms on page one of Google",
        "before": 340,
        "after": 830,
        "beforeText": "340",
        "afterText": "830",
        "times": "2.5",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "top3",
        "measure": "Search terms in Google's top three",
        "before": 140,
        "after": 220,
        "beforeText": "140",
        "afterText": "220",
        "times": "1.6",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "bing",
        "measure": "Clicks from Bing",
        "before": 50,
        "after": 100,
        "beforeText": "50",
        "afterText": "100",
        "times": "2.0",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Bing Webmaster Tools",
        "window": "July to September 2025 vs 2026, Bing Webmaster Tools"
      }
    ],
    "note": "Some lines compare different months of the year. Season plays a part in those lines."
  },
  {
    "sector": "Vehicle listings site",
    "lead": "",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 4,
        "after": 470,
        "beforeText": "4",
        "afterText": "470",
        "times": "",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "page1",
        "measure": "Search terms on page one of Google",
        "before": 17700,
        "after": 21800,
        "beforeText": "17,700",
        "afterText": "21,800",
        "times": "1.2",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "top3",
        "measure": "Search terms in Google's top three",
        "before": 4500,
        "after": 5400,
        "beforeText": "4,500",
        "afterText": "5,400",
        "times": "1.2",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "impressions",
        "measure": "Google impressions",
        "before": 2700000,
        "after": 2900000,
        "beforeText": "2.7 million",
        "afterText": "2.9 million",
        "times": "1.1",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "terms",
        "measure": "Search terms the site appears for",
        "before": 33700,
        "after": 40300,
        "beforeText": "33,700",
        "afterText": "40,300",
        "times": "1.2",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "bing",
        "measure": "Clicks from Bing",
        "before": 1400,
        "after": 1600,
        "beforeText": "1,400",
        "afterText": "1,600",
        "times": "1.1",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Bing Webmaster Tools",
        "window": "July to September 2025 vs 2026, Bing Webmaster Tools"
      }
    ],
    "note": "Not listed: clicks from Google and organic search visits. They did not rise by 5% or more or the site had no comparable data."
  },
  {
    "sector": "Hotel",
    "lead": "ai",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 2,
        "after": 1500,
        "beforeText": "2",
        "afterText": "1,500",
        "times": "",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "all",
        "measure": "All website visits, every channel",
        "before": 16100,
        "after": 21200,
        "beforeText": "16,100",
        "afterText": "21,200",
        "times": "1.3",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "organic",
        "measure": "Organic search visits",
        "before": 12700,
        "after": 14200,
        "beforeText": "12,700",
        "afterText": "14,200",
        "times": "1.1",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "page1",
        "measure": "Search terms on page one of Google",
        "before": 1400,
        "after": 2000,
        "beforeText": "1,400",
        "afterText": "2,000",
        "times": "1.4",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "top3",
        "measure": "Search terms in Google's top three",
        "before": 500,
        "after": 740,
        "beforeText": "500",
        "afterText": "740",
        "times": "1.5",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": "Not listed: clicks from Google. It did not rise by 5% or more or the site had no comparable data."
  },
  {
    "sector": "Financial services firm",
    "lead": "organic",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 5,
        "after": 110,
        "beforeText": "5",
        "afterText": "110",
        "times": "",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "all",
        "measure": "All website visits, every channel",
        "before": 28500,
        "after": 63700,
        "beforeText": "28,500",
        "afterText": "63,700",
        "times": "2.2",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "organic",
        "measure": "Organic search visits",
        "before": 10700,
        "after": 20200,
        "beforeText": "10,700",
        "afterText": "20,200",
        "times": "1.9",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "terms",
        "measure": "Search terms the site appears for",
        "before": 11800,
        "after": 12900,
        "beforeText": "11,800",
        "afterText": "12,900",
        "times": "1.1",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": "Not listed: clicks from Google. It did not rise by 5% or more or the site had no comparable data."
  },
  {
    "sector": "Second healthcare clinic",
    "lead": "",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 40,
        "after": 530,
        "beforeText": "40",
        "afterText": "530",
        "times": "",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "page1",
        "measure": "Search terms on page one of Google",
        "before": 35700,
        "after": 62500,
        "beforeText": "35,700",
        "afterText": "62,500",
        "times": "1.7",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "top3",
        "measure": "Search terms in Google's top three",
        "before": 26100,
        "after": 40500,
        "beforeText": "26,100",
        "afterText": "40,500",
        "times": "1.6",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "terms",
        "measure": "Search terms the site appears for",
        "before": 58000,
        "after": 76700,
        "beforeText": "58,000",
        "afterText": "76,700",
        "times": "1.3",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": "Clicks or organic visits fell on this site over the same period. The lines above are the measures that grew."
  },
  {
    "sector": "Second financial services firm",
    "lead": "",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 230,
        "after": 660,
        "beforeText": "230",
        "afterText": "660",
        "times": "",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "page1",
        "measure": "Search terms on page one of Google",
        "before": 7900,
        "after": 15600,
        "beforeText": "7,900",
        "afterText": "15,600",
        "times": "2.0",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "top3",
        "measure": "Search terms in Google's top three",
        "before": 3700,
        "after": 5100,
        "beforeText": "3,700",
        "afterText": "5,100",
        "times": "1.4",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "terms",
        "measure": "Search terms the site appears for",
        "before": 28500,
        "after": 38500,
        "beforeText": "28,500",
        "afterText": "38,500",
        "times": "1.4",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": "Clicks or organic visits fell on this site over the same period. The lines above are the measures that grew."
  },
  {
    "sector": "Engineering services company",
    "lead": "",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 15,
        "after": 300,
        "beforeText": "15",
        "afterText": "300",
        "times": "",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "page1",
        "measure": "Search terms on page one of Google",
        "before": 14500,
        "after": 17600,
        "beforeText": "14,500",
        "afterText": "17,600",
        "times": "1.2",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "top3",
        "measure": "Search terms in Google's top three",
        "before": 4000,
        "after": 4500,
        "beforeText": "4,000",
        "afterText": "4,500",
        "times": "1.1",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "terms",
        "measure": "Search terms the site appears for",
        "before": 30800,
        "after": 38300,
        "beforeText": "30,800",
        "afterText": "38,300",
        "times": "1.2",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": "Clicks or organic visits fell on this site over the same period. The lines above are the measures that grew."
  },
  {
    "sector": "Property company",
    "lead": "",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 8,
        "after": 100,
        "beforeText": "8",
        "afterText": "100",
        "times": "",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "page1",
        "measure": "Search terms on page one of Google",
        "before": 2000,
        "after": 2300,
        "beforeText": "2,000",
        "afterText": "2,300",
        "times": "1.1",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      },
      {
        "key": "bing",
        "measure": "Clicks from Bing",
        "before": 220,
        "after": 240,
        "beforeText": "220",
        "afterText": "240",
        "times": "1.1",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Bing Webmaster Tools",
        "window": "July to September 2025 vs 2026, Bing Webmaster Tools"
      }
    ],
    "note": "Clicks or organic visits fell on this site over the same period. The lines above are the measures that grew."
  },
  {
    "sector": "Transport company",
    "lead": "",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 2,
        "after": 260,
        "beforeText": "2",
        "afterText": "260",
        "times": "",
        "from": "May to Sep 2024",
        "to": "May to Sep 2026",
        "source": "Google Analytics 4",
        "window": "May to September 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "all",
        "measure": "All website visits, every channel",
        "before": 13800,
        "after": 27500,
        "beforeText": "13,800",
        "afterText": "27,500",
        "times": "2.0",
        "from": "May to Sep 2024",
        "to": "May to Sep 2026",
        "source": "Google Analytics 4",
        "window": "May to September 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "organic",
        "measure": "Organic search visits",
        "before": 10500,
        "after": 14100,
        "beforeText": "10,500",
        "afterText": "14,100",
        "times": "1.3",
        "from": "May to Sep 2024",
        "to": "May to Sep 2026",
        "source": "Google Analytics 4",
        "window": "May to September 2024 vs 2026, Google Analytics 4"
      }
    ],
    "note": "Not listed: clicks from Google. It did not rise by 5% or more or the site had no comparable data."
  },
  {
    "sector": "Third healthcare clinic",
    "lead": "",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 7,
        "after": 230,
        "beforeText": "7",
        "afterText": "230",
        "times": "",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "page1",
        "measure": "Search terms on page one of Google",
        "before": 9500,
        "after": 10500,
        "beforeText": "9,500",
        "afterText": "10,500",
        "times": "1.1",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Search Console",
        "window": "July to September 2025 vs 2026, Search Console"
      }
    ],
    "note": "Clicks or organic visits fell on this site over the same period. The lines above are the measures that grew."
  },
  {
    "sector": "Third financial services firm",
    "lead": "",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 14,
        "after": 120,
        "beforeText": "14",
        "afterText": "120",
        "times": "",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      },
      {
        "key": "bing",
        "measure": "Clicks from Bing",
        "before": 130,
        "after": 170,
        "beforeText": "130",
        "afterText": "170",
        "times": "1.3",
        "from": "Jul to Sep 2025",
        "to": "Jul to Sep 2026",
        "source": "Bing Webmaster Tools",
        "window": "July to September 2025 vs 2026, Bing Webmaster Tools"
      }
    ],
    "note": "Clicks or organic visits fell on this site over the same period. The lines above are the measures that grew."
  },
  {
    "sector": "Security company",
    "lead": "",
    "lines": [
      {
        "key": "ai",
        "measure": "Visits from AI assistants",
        "before": 40,
        "after": 260,
        "beforeText": "40",
        "afterText": "260",
        "times": "",
        "from": "May to Oct 2024",
        "to": "May to Oct 2026",
        "source": "Google Analytics 4",
        "window": "May to October 2024 vs 2026, Google Analytics 4"
      }
    ],
    "note": "Clicks or organic visits fell on this site over the same period. The lines above are the measures that grew."
  }
];

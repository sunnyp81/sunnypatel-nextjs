/** Public, source-linked identity facts. Keep legal names and private addresses out of this record. */
export const PUBLIC_IDENTITY = {
  name: "Sunny Patel",
  role: "SEO Consultant & AI Strategist",
  location: "Reading, Berkshire",
  about: "https://sunnypatel.co.uk/about/",
  description:
    "Sunny Patel is an independent SEO consultant and AI strategist based in Reading, Berkshire. He helps UK businesses with technical SEO, search-led content and measuring how they appear in AI search.",
  personalProfiles: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sunny-patel-co-uk/" },
    { label: "GitHub", url: "https://github.com/sunnyp81" },
  ],
  // Business listings refer to the practice, not to the individual.
  // Add other links only when the identity and public location have been checked.
  businessProfiles: [
    "https://maps.google.com/?cid=2292818604572155987",
    "https://theorg.com/org/sunnypatel-co-uk",
  ],
} as const;

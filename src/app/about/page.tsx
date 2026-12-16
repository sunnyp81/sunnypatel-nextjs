import { buildMetadata } from "@/lib/metadata";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { AboutHero } from "@/components/about/about-hero";
import { AboutIdentity } from "@/components/about/about-identity";
import { PUBLIC_IDENTITY } from "@/data/public-identity";
import { AboutStory } from "@/components/about/about-story";
import { AboutMethodology } from "@/components/about/about-methodology";
import { AboutAiProof } from "@/components/about/about-ai-proof";
import { AboutTimeline } from "@/components/about/about-timeline";
import { AboutValues } from "@/components/about/about-values";
import { AboutFaq } from "@/components/about/about-faq";
import { Cta } from "@/components/sections/cta";
import { faqSchema, profileImageSchema, reviewSchema, schemaGraph } from "@/lib/schema";
import { faqs } from "@/lib/faq-data";
import { TESTIMONIALS } from "@/lib/testimonial-data";

export function generateMetadata() {
  return buildMetadata({
    title: "About Sunny Patel | SEO Consultant & AI Strategist | Berkshire",
    description: PUBLIC_IDENTITY.description,
    path: "/about",
  });
}

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: schemaGraph(
            {
              "@type": "ProfilePage",
              "@id": `${PUBLIC_IDENTITY.about}#profile`,
              url: PUBLIC_IDENTITY.about,
              name: `About ${PUBLIC_IDENTITY.name}`,
              description: PUBLIC_IDENTITY.description,
              mainEntity: { "@id": "https://sunnypatel.co.uk/#person" },
              isPartOf: { "@id": "https://sunnypatel.co.uk/#website" },
            },
            faqSchema(faqs),
            profileImageSchema(),
            ...(TESTIMONIALS.length > 0 ? [reviewSchema(TESTIMONIALS)] : [])
          ),
        }}
      />
      <Navbar />
      <div id="main-content" tabIndex={-1} />
      <AboutHero />
      <AboutIdentity />
      <AboutStory />
      <AboutMethodology />
      <AboutAiProof />
      <AboutTimeline />
      <AboutValues />
      <AboutFaq />
      <Cta />
      <Footer />
    </main>
  );
}

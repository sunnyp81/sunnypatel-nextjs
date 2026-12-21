import Link from "next/link";
import { PUBLIC_IDENTITY } from "@/data/public-identity";

const evidence = [
  { href: "/portfolio/", title: "Client case studies", text: "See the problem, the work and the results reported for each project." },
  { href: "/research/", title: "Original research", text: "Check the samples, methods and downloadable data behind my studies." },
  { href: "/ai-visibility-results/", title: "AI referral results", text: "See measured visits from AI assistants to my own sites, separate from client results." },
];

export function AboutIdentity() {
  return (
    <section id="verify" aria-labelledby="verify-heading" className="scroll-mt-28 py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-6">
        <div className="rounded-3xl border border-hairline bg-surface-1 p-6 md:p-10">
          <h2 id="verify-heading" className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Where to verify my work
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{PUBLIC_IDENTITY.description}</p>
          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {evidence.map(({ href, title, text }) => (
              <li key={href} className="rounded-xl border border-hairline bg-background p-4">
                <Link href={href} className="font-semibold text-brand-ink underline underline-offset-4">{title}</Link>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <span className="font-semibold text-foreground">My profiles:</span>
            {PUBLIC_IDENTITY.personalProfiles.map(({ label, url }) => (
              <a key={url} href={url} className="text-brand-ink underline underline-offset-4">{label}</a>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

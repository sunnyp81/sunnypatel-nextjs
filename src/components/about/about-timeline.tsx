"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Briefcase, Code2 } from "lucide-react";
import { AGENCY_ROLE } from "@/data/agency-role";

const entries = [
  {
    icon: <Briefcase className="h-4 w-4" />,
    period: AGENCY_ROLE.employedShort,
    role: AGENCY_ROLE.title,
    company: "Figment Agency",
    description:
      `Agency-side SEO with a team across ${AGENCY_ROLE.sites} client sites in a range of industries.`,
    color: "var(--brand-ink)",
    border: "border-brand/20",
    bg: "bg-brand/10",
  },
  {
    icon: <Code2 className="h-4 w-4" />,
    period: "2012 to present",
    role: "SEO / AI Specialist",
    company: "Independent",
    description:
      "Built and ranked 45 profitable content websites from scratch. Full-stack SEO covering keyword research, content strategy, link acquisition, and advanced AI prompt engineering for automation.",
    color: "var(--success-ink)",
    border: "border-success/20",
    bg: "bg-success/10",
  },
];

export function AboutTimeline() {
  return (
    <section id="experience" className="relative scroll-mt-28 py-24 md:py-32">
      {/* Background accent */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse at center, black 20%, transparent 65%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 65%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gold-ink">
            Background
          </p>
          <h2
            className="text-3xl font-bold text-foreground md:text-4xl"
            style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}
          >
            Experience
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-brand/30 via-hairline-strong dark:via-white/[0.08] to-transparent md:left-1/2 md:-translate-x-px" />

          <div className="space-y-8">
            {entries.map((entry, i) => (
              <motion.div
                key={entry.role + entry.company}
                className={`relative flex gap-6 pl-10 md:pl-0 md:w-[calc(50%-2rem)] ${
                  i % 2 === 0 ? "md:ml-auto md:pl-10" : "md:mr-auto md:pr-10 md:flex-row-reverse md:text-right"
                }`}
                initial={{ opacity: 0, x: i % 2 === 0 ? 24 : -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.01 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Dot on the line */}
                <div
                  className={`absolute top-5 h-3 w-3 rounded-full border-2 bg-background ${
                    i % 2 === 0
                      ? "left-[13px] md:left-[-6px]"
                      : "left-[13px] md:right-[-6px] md:left-auto"
                  }`}
                  style={{ borderColor: entry.color }}
                />

                {/* Card */}
                <div className="flex-1 rounded-2xl border border-hairline dark:border-white/[0.06] bg-surface-1 dark:bg-white/[0.02] p-6 transition-colors duration-200 hover:border-hairline-strong dark:hover:border-white/[0.1] hover:bg-surface-2 dark:hover:bg-white/[0.03]">
                  <div
                    className={`mb-3 flex items-center gap-3 ${i % 2 !== 0 ? "md:justify-end" : ""}`}
                  >
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg border ${entry.border} ${entry.bg}`}
                      style={{ color: entry.color }}
                    >
                      {entry.icon}
                    </div>
                    <span
                      className="lit-label lit-label--sm"
                    >
                      {entry.period}
                    </span>
                  </div>
                  <h3
                    className="mb-0.5 text-lg font-semibold text-foreground"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {entry.role}
                  </h3>
                  <p className="mb-3 text-sm font-medium text-muted-foreground/70">
                    {entry.company}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {entry.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
          Client results and my own live numbers are on the{" "}
          <Link href="/proof/" className="font-semibold text-brand-ink underline-offset-4 hover:underline">
            Proof page
          </Link>
          . Key facts about me are listed with their sources on the{" "}
          <Link href="/facts/" className="font-semibold text-brand-ink underline-offset-4 hover:underline">
            Facts page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

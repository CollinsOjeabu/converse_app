"use client";

import { CompanionCard } from "@/components/library/CompanionCard";
import { RecentLessons } from "@/components/dashboard/RecentLessons";
import { PromoCard } from "@/components/dashboard/PromoCard";

const ACTIVE_COMPANIONS = [
  {
    id: "1",
    name: "Neura the Brainy Explorer",
    topic: "Neural Network of the Brain",
    subject: "Science",
    duration: "45 mins"
  },
  {
    id: "9",
    name: "Countsy the Number Wizard",
    topic: "Derivatives & Integrals",
    subject: "Maths",
    duration: "30 mins"
  },
  {
    id: "3",
    name: "Verba the Vocabulary Builder",
    topic: "English Literature",
    subject: "Language",
    duration: "30 mins"
  }
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-10">

        {/* Header */}
        <h1 className="text-3xl font-bold text-brand-text-dark">Dashboard</h1>

        {/* Top Section: Active Companions */}
        <section>
          {/* Grid: 3 columns strict on lg+ matching design */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:gap-8">
            {ACTIVE_COMPANIONS.map((companion) => (
              <CompanionCard
                key={companion.id}
                id={companion.id}
                name={companion.name}
                topic={companion.topic}
                subject={companion.subject}
                duration={companion.duration}
              />
            ))}
          </div>
        </section>

        {/* Bottom Section: Split View */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-3 min-h-[600px]">
          {/* Left Column: Recent Lessons (Span 2) */}
          <div className="lg:col-span-2 h-full">
            <RecentLessons />
          </div>

          {/* Right Column: Promo Card (Span 1) */}
          <div className="h-full">
            <PromoCard />
          </div>
        </section>

      </div>
    </div>
  );
}

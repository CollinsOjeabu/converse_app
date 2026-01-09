"use client";

import { FilterBar } from "@/components/library/FilterBar";
import { CompanionCard } from "@/components/library/CompanionCard";

const MOCK_COMPANIONS = [
    {
        id: "1",
        name: "Prompt Engineerting",
        topic: "Neural Network of the Brain",
        subject: "Science",
        duration: "45 mins"
    },
    {
        id: "2",
        name: "The Growth Expert",
        topic: "Scaling Your Business Successfully",
        subject: "Business",
        duration: "20 mins"
    },
    {
        id: "3",
        name: "Verba the Vocabulary Builder",
        topic: "English Literature",
        subject: "Language",
        duration: "30 mins"
    },
    {
        id: "4",
        name: "Memo, the Memory Keeper",
        topic: "World Wars: Causes & Effects",
        subject: "History",
        duration: "15 mins"
    },
    {
        id: "5",
        name: "Codey, the Logic Hacker",
        topic: "Intro to If-Else Statements",
        subject: "Coding",
        duration: "30 mins"
    },
    {
        id: "6",
        name: "The Market Maestro",
        topic: "The Basics of Supply & Demand",
        subject: "Economics",
        duration: "10 mins"
    },
    {
        id: "7",
        name: "GeoMax, the Map Master",
        topic: "The Oceans of the World",
        subject: "Geography",
        duration: "20 mins"
    },
    {
        id: "8",
        name: "The Investment Builder",
        topic: "Understanding Mutual Funds",
        subject: "Finance",
        duration: "25 mins"
    },
    {
        id: "9",
        name: "Countsy the Number Wizard",
        topic: "Derivatives & Integrals",
        subject: "Maths",
        duration: "30 mins"
    }
];

export default function LibraryPage() {
    return (
        <div className="min-h-screen bg-background py-10 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl space-y-8">
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <h1 className="text-3xl font-bold text-brand-text-dark">Companion Library</h1>
                    <div className="w-full md:w-auto md:min-w-[500px]">
                        <FilterBar />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:gap-8">
                    {MOCK_COMPANIONS.map((companion) => (
                        <CompanionCard
                            key={companion.id}
                            name={companion.name}
                            topic={companion.topic}
                            subject={companion.subject}
                            duration={companion.duration}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

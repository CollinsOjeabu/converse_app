"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FlaskConical, Calculator, MessageCircle, Code2, ScrollText, Divide } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data for the list
const RECENT_LESSONS = [
    {
        icon: FlaskConical,
        iconBg: "bg-card-purple", // Neura
        name: "Neura the Brainy Explorer",
        topic: "Neural Networks of the Brain",
        subject: "Science",
        duration: "45 mins"
    },
    {
        icon: Calculator, // Using Calculator for Math
        iconBg: "bg-card-yellow", // Algebrina (Maths) -> Yellow usually
        name: "Algebrina, the Eq Queen",
        topic: "Solving Linear Equations",
        subject: "Maths",
        duration: "20 mins"
    },
    {
        icon: MessageCircle,
        iconBg: "bg-card-blue", // Luna (Language) -> Blue
        name: "Luna, Your Grammar Guide",
        topic: "Mastering Tenses in English",
        subject: "Language",
        duration: "32 mins"
    },
    {
        icon: Code2,
        iconBg: "bg-card-pink", // Codey (Coding) -> Pink
        name: "Codey, the Logic Hacker",
        topic: "Intro to If-Else Statements",
        subject: "Coding",
        duration: "30 mins"
    },
    {
        icon: ScrollText,
        iconBg: "bg-card-yellow", // Memo (History) -> Yellow
        name: "Memo, the Memory Keeper",
        topic: "World Wars: Causes & Effects",
        subject: "History",
        duration: "15 mins"
    }
];

export function RecentLessons() {
    return (
        <Card className="h-full border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-brand-text-dark mb-8">Recently completed lessons</h2>

            {/* Table Header */}
            <div className="flex items-center text-sm font-semibold text-gray-500 mb-6">
                <div className="flex-1">Lessons</div>
                <div className="hidden sm:block w-32 text-center">Subject</div>
                <div className="hidden sm:block w-24 text-right">Duration</div>
            </div>

            <div className="flex flex-col gap-2">
                {RECENT_LESSONS.map((lesson, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors duration-200 cursor-pointer group">
                        {/* Icon Box */}
                        <div className={cn("flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110", lesson.iconBg)}>
                            <lesson.icon className="h-8 w-8 text-black" strokeWidth={2} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <h3 className="text-base font-bold text-brand-text-dark truncate">
                                {lesson.name}
                            </h3>
                            <p className="text-sm text-gray-500 truncate mt-1">
                                Topic: {lesson.topic}
                            </p>
                        </div>

                        {/* Subject (Hidden on mobile) */}
                        <div className="hidden sm:flex w-32 justify-center">
                            <Badge variant="solid" className="px-4 py-1.5 capitalize rounded-full bg-[#111827]">
                                {lesson.subject}
                            </Badge>
                        </div>

                        {/* Duration (Hidden on mobile) */}
                        <div className="hidden sm:block w-24 text-right text-lg font-medium text-brand-text-dark">
                            {lesson.duration}
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
}

"use client";

import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Bookmark, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

// Map subjects to the specific pastel colors from Figma
const colorMap: Record<string, string> = {
    science: "bg-card-purple",
    business: "bg-card-yellow",
    language: "bg-card-blue",
    history: "bg-card-yellow", // Using yellow per screenshot (Memo)
    coding: "bg-card-pink",
    economics: "bg-card-green",
    geography: "bg-card-pink", // Using pink per screenshot (GeoMax)
    finance: "bg-card-blue", // Using blue per screenshot (Investment Builder) or Aqua? Let's check logic. Using Blue to match 'Verba' style for now if similar
    maths: "bg-card-yellow",
    default: "bg-white",
};

interface CompanionCardProps {
    id: string;
    name: string;
    topic: string;
    subject: string;
    duration: string;
}

export function CompanionCard({ id, name, topic, subject, duration }: CompanionCardProps) {
    const router = useRouter();
    const normalizedSubject = subject.toLowerCase();
    const bgClass = colorMap[normalizedSubject] || colorMap.default;

    return (
        <Card className={cn(
            "border-black/5 flex flex-col justify-between h-full min-h-[280px] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5",
            bgClass
        )}>
            <div>
                <div className="flex items-start justify-between mb-4">
                    <Badge variant="solid" className="bg-black text-white px-4 py-1.5 text-xs capitalize">
                        {subject}
                    </Badge>
                    <button className="text-black hover:opacity-70 transition-opacity">
                        <Bookmark className="h-5 w-5 fill-black" />
                    </button>
                </div>

                <h3 className="text-xl font-bold text-brand-text-dark leading-tight mb-2">
                    {name}
                </h3>

                <p className="text-sm font-medium text-brand-text-dark/80 mb-4 line-clamp-2">
                    Topic: {topic}
                </p>

                <div className="flex items-center text-xs font-semibold text-brand-text-dark/70 mb-6">
                    <Clock className="h-3.5 w-3.5 mr-1.5" />
                    {duration} duration
                </div>
            </div>

            <Button
                onClick={() => router.push(`/session/${id}`)}
                className="w-full bg-[#FF5E3A] hover:bg-[#E04F2E] text-white rounded-xl h-11 font-semibold text-sm shadow-md"
            >
                Launch Lesson
            </Button>
        </Card>
    );
}

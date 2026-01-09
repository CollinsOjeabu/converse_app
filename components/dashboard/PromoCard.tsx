"use client";

import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Plus, GraduationCap, Calculator, Code2, ScrollText, MessageCircle } from "lucide-react";

export function PromoCard() {
    const router = useRouter();

    return (
        <Card variant="promo" className="relative h-full flex flex-col items-center text-center p-8 overflow-hidden bg-[#1F2937] text-white">

            {/* Yellow Pill */}
            <div className="bg-[#FDE047] text-black text-xs font-bold px-4 py-2 rounded-full mb-6">
                Start learning your way.
            </div>

            <h2 className="text-3xl font-bold mb-4 leading-tight">
                Build a Personalize<br />Learning Companion
            </h2>

            <p className="text-gray-400 text-sm mb-12 max-w-xs mx-auto">
                Pick a name, subject, voice, & personality — and start learning through voice conversations that feel natural and fun.
            </p>

            {/* Floating Icons Graphic (Approximation with absolute positioning or Grid) */}
            <div className="relative w-full h-40 mb-8 max-w-xs mx-auto">
                {/* Using CSS grid to scatter icons loosely closely to design */}
                <div className="flex flex-wrap justify-center gap-6 opacity-90">
                    <GraduationCap className="h-10 w-10 text-card-purple animate-[float_6s_ease-in-out_infinite]" />
                    <Calculator className="h-10 w-10 text-card-yellow animate-[float_6s_ease-in-out_2s_infinite]" />
                    <Code2 className="h-10 w-10 text-card-pink animate-[float_5s_ease-in-out_1s_infinite]" />
                    <MessageCircle className="h-10 w-10 text-card-blue animate-[float_7s_ease-in-out_3s_infinite]" />
                    <ScrollText className="h-10 w-10 text-card-yellow animate-[float_6s_ease-in-out_4s_infinite]" />
                </div>
                {/* Central Badge Graphic is complex, skipping strict 3D graphic, using iconography */}
            </div>

            <div className="mt-auto w-full">
                <Button
                    onClick={() => router.push('/builder')}
                    className="w-full bg-[#FF5E3A] hover:bg-[#E04F2E] text-white font-semibold h-12 rounded-xl"
                >
                    <Plus className="mr-2 h-5 w-5" />
                    Build New Companion
                </Button>
            </div>
        </Card>
    );
}

function FlaskConical(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2" />
            <path d="M8.5 2h7" />
            <path d="M7 16h10" />
        </svg>
    )
}

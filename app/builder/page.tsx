"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Image as ImageIcon, Upload } from "lucide-react";

// Mappings
const VOICE_MAP = {
    female: "voice-female-placeholder",
    male: "voice-male-placeholder",
    neutral: "voice-neutral-placeholder"
};

export default function CompanionBuilder() {
    const router = useRouter();
    const { userId } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Form State
    const [formData, setFormData] = useState({
        name: "",
        subject: "",
        focus: "", // Teaching Focus
        voice: "female",
        style: "formal",
        language: "English"
    });

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userId) return;
        setLoading(true);
        setError(null);

        try {
            // 1. Generate System Prompt
            const systemPrompt = `You are a ${formData.style} AI tutor specializing in ${formData.subject}. Your goal is to teach ${formData.focus} using clear explanations in ${formData.language}. 
      
      Instructions:
      - Ask guiding questions to help the learner understand concepts.
      - Adapt your explanations based on the learner's responses.
      - Stay strictly within the domain of ${formData.subject}.
      - Maintain a ${formData.style} tone throughout the conversation.`;

            // 2. Insert into Supabase
            const { error: dbError } = await supabase.from('companions').insert({
                user_id: userId,
                name: formData.name,
                description: `${formData.subject} - ${formData.focus}`,
                voice_id: VOICE_MAP[formData.voice as keyof typeof VOICE_MAP],
                system_prompt: systemPrompt
            });

            if (dbError) throw dbError;

            // 3. Redirect
            router.push('/library');

        } catch (err: any) {
            console.error("Error creating companion:", err);
            setError(err.message || "Failed to create companion. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 flex justify-center">
            <div className="w-full max-w-2xl">
                <h1 className="text-3xl font-bold text-black mb-10">Companion Builder</h1>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">

                    {/* Icon Upload (UI Only) */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Companion icon</label>
                        <div className="flex items-center gap-4">
                            <div className="h-14 w-14 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
                                <ImageIcon className="h-6 w-6 text-gray-400" />
                            </div>
                            <button type="button" className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                                <Upload className="h-4 w-4" />
                                Upload image
                            </button>
                        </div>
                    </div>

                    {/* Name */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Companion name</label>
                        <Input
                            required
                            placeholder="Enter the companion name - ex: Calculus King"
                            value={formData.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            className="h-12 border-gray-300 focus:border-brand-orange focus:ring-brand-orange rounded-lg"
                        />
                    </div>

                    {/* Subject */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Subject</label>
                        <Input
                            required
                            placeholder="Enter the subject - ex: Math"
                            value={formData.subject}
                            onChange={(e) => handleChange('subject', e.target.value)}
                            className="h-12 border-gray-300 focus:border-brand-orange focus:ring-brand-orange rounded-lg"
                        />
                    </div>

                    {/* Teaching Focus */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">What should this companion teach?</label>
                        <Input
                            required
                            placeholder="Enter the topic you want to learn - ex: Derivatives"
                            value={formData.focus}
                            onChange={(e) => handleChange('focus', e.target.value)}
                            className="h-12 border-gray-300 focus:border-brand-orange focus:ring-brand-orange rounded-lg"
                        />
                    </div>

                    {/* Voice Type */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Voice Type</label>
                        <div className="relative">
                            <select
                                value={formData.voice}
                                onChange={(e) => handleChange('voice', e.target.value)}
                                className="w-full h-12 appearance-none rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium text-gray-900 focus:border-brand-orange focus:outline-none focus:ring-1 focus:ring-brand-orange"
                            >
                                <option value="female">Female</option>
                                <option value="male">Male</option>
                                <option value="neutral">Neutral</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                                <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Speaking Style */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Speaking Style</label>
                        <div className="relative">
                            <select
                                value={formData.style}
                                onChange={(e) => handleChange('style', e.target.value)}
                                className="w-full h-12 appearance-none rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium text-gray-900 focus:border-brand-orange focus:outline-none focus:ring-1 focus:ring-brand-orange"
                            >
                                <option value="formal">Formal</option>
                                <option value="friendly">Friendly</option>
                                <option value="casual">Casual</option>
                                <option value="socratic">Socratic</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                                <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Language */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">Language</label>
                        <div className="relative">
                            <select
                                value={formData.language}
                                onChange={(e) => handleChange('language', e.target.value)}
                                className="w-full h-12 appearance-none rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium text-gray-900 focus:border-brand-orange focus:outline-none focus:ring-1 focus:ring-brand-orange"
                            >
                                <option value="English">English</option>
                                <option value="Spanish">Spanish</option>
                                <option value="French">French</option>
                                <option value="German">German</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                                <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full h-12 bg-[#FF5E3A] hover:bg-[#E04F2E] text-white font-bold rounded-xl text-base disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Building..." : "Build Companion"}
                        </Button>
                    </div>

                </form>
            </div>
        </div>
    );
}

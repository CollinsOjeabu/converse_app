"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";

export function FilterBar() {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-end w-full">
            <div className="relative w-full sm:max-w-md">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                    placeholder="Search your companions..."
                    className="pl-10 h-10 bg-white"
                />
            </div>
            <div className="w-full sm:w-48">
                <select className="h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-gray-600 focus:border-brand-orange focus:outline-none focus:ring-1 focus:ring-brand-orange">
                    <option value="">Select subject</option>
                    <option value="science">Science</option>
                    <option value="business">Business</option>
                    <option value="language">Language</option>
                    <option value="history">History</option>
                    <option value="coding">Coding</option>
                    <option value="economics">Economics</option>
                    <option value="geography">Geography</option>
                    <option value="finance">Finance</option>
                    <option value="maths">Maths</option>
                </select>
            </div>
        </div>
    );
}

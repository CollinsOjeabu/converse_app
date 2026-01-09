"use client";

import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-[#F9FAFB] py-12 px-4 sm:px-6 lg:px-8">
            <SignIn
                appearance={{
                    elements: {
                        // Card Styling
                        card: "bg-white rounded-[32px] shadow-none border border-black/80 p-10 w-full max-w-[480px]",
                        headerTitle: "text-2xl font-bold text-black mb-2",
                        headerSubtitle: "text-gray-500 text-sm",

                        // Social Button (Google)
                        socialButtonsBlockButton: "rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 h-12",
                        socialButtonsBlockButtonText: "text-gray-600",

                        // Divider
                        dividerLine: "bg-gray-200",
                        dividerText: "text-gray-400 text-xs",

                        // Form Fields
                        formFieldLabel: "text-sm font-semibold text-gray-700 mb-1.5",
                        formFieldInput: "rounded-lg border-gray-200 focus:ring-brand-orange focus:border-brand-orange h-11",

                        // Primary Button (Continue)
                        formButtonPrimary: "bg-[#FF5E3A] hover:bg-[#FF4620] text-sm font-semibold h-12 rounded-xl normal-case",

                        // Footer
                        // Footer
                        footerActionLink: "text-brand-orange hover:text-brand-orange/80 font-bold",
                        footerActionText: "text-gray-500",
                        footer: "pb-0" // Ensure padding doesn't look weird
                    },
                    layout: {
                        socialButtonsPlacement: "top",
                        showOptionalFields: false,
                    }
                }}
            />
        </div>
    );
}

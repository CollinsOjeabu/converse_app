import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "outline" | "ghost" | "link";
    size?: "sm" | "md" | "lg" | "icon";
    isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", isLoading, children, disabled, ...props }, ref) => {

        const variants = {
            primary: "bg-brand-orange text-white hover:bg-[#E04F2E] shadow-sm active:scale-95",
            outline: "border-2 border-slate-200 bg-transparent hover:bg-slate-50 text-brand-text-dark",
            ghost: "bg-transparent hover:bg-slate-100 text-brand-text-dark",
            link: "text-brand-orange underline-offset-4 hover:underline bg-transparent"
        };

        const sizes = {
            sm: "h-9 px-3 text-sm rounded-lg",
            md: "h-12 px-6 text-base rounded-xl",
            lg: "h-14 px-8 text-lg rounded-2xl",
            icon: "h-10 w-10 p-2 rounded-xl flex items-center justify-center"
        };

        return (
            <button
                ref={ref}
                disabled={disabled || isLoading}
                className={cn(
                    "inline-flex items-center justify-center font-semibold transition-all duration-200 focus-visible:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {children}
            </button>
        );
    }
);
Button.displayName = "Button";

export { Button };

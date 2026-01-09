import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: "solid" | "outline" | "subtle";
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
    ({ className, variant = "solid", ...props }, ref) => {
        return (
            <span
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset",
                    variant === "solid" && "bg-black text-white ring-black",
                    variant === "outline" && "bg-transparent text-brand-text-dark ring-slate-200",
                    variant === "subtle" && "bg-slate-100 text-brand-text-dark ring-transparent",
                    className
                )}
                {...props}
            />
        );
    }
);
Badge.displayName = "Badge";

export { Badge };

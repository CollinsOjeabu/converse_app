import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "promo" | "flat";
}

const Card = forwardRef<HTMLDivElement, CardProps>(
    ({ className, variant = "default", ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    "rounded-3xl p-6 transition-all",
                    variant === "default" && "bg-white border border-black/5 shadow-sm",
                    variant === "promo" && "bg-promo-bg text-promo-text",
                    variant === "flat" && "bg-transparent border-none shadow-none",
                    className
                )}
                {...props}
            />
        );
    }
);
Card.displayName = "Card";

export { Card };

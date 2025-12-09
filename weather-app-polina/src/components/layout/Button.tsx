import React from "react";
import { cn } from "@/lib/utils";

export const Button: React.FC<
    React.ButtonHTMLAttributes<HTMLButtonElement>
> = ({ className, children, ...rest }) => {
    return (
        <button
            {...rest}
            className={cn(
                "inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-xl transition",
                "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lime-500",
                className
            )}
        >
            {children}
        </button>
    );
};

"use client";

import { ChevronDown } from "lucide-react";

export default function ScrollIndicator({ targetId }: { targetId: string }) {
    const handleClick = () => {
        const el = document.getElementById(targetId);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <button
            onClick={handleClick}
            className="group flex flex-col items-center gap-2 transition-opacity hover:opacity-80"
            aria-label="Scroll down"
        >
            <span className="text-sm tracking-widest text-valentine-rose/60 uppercase">
                Scroll
            </span>
            <div className="animate-bounce-soft flex h-10 w-6 items-center justify-center rounded-full border-2 border-valentine-rose/30">
                <ChevronDown className="h-4 w-4 text-valentine-rose/60" />
            </div>
        </button>
    );
}

"use client";

import { useState, useEffect } from "react";

interface Heart {
    id: number;
    left: string;
    size: number;
    duration: string;
    delay: string;
    opacity: number;
    variant: "heart" | "sparkle" | "dot";
    bottom: string;
}

function seededRandom(seed: number) {
    const x = Math.sin(seed + 1) * 10000;
    return x - Math.floor(x);
}

function generateHearts(count: number): Heart[] {
    return Array.from({ length: count }, (_, i) => {
        const r = (offset: number) => seededRandom(i * 7 + offset);
        const variant = (["heart", "sparkle", "dot"] as const)[
            Math.floor(r(0) * 3)
        ];
        return {
            id: i,
            left: `${(r(1) * 100).toFixed(2)}%`,
            size: parseFloat((r(2) * 16 + 8).toFixed(2)),
            duration: `${(r(3) * 8 + 6).toFixed(2)}s`,
            delay: `${(r(4) * 10).toFixed(2)}s`,
            opacity: parseFloat((r(5) * 0.4 + 0.1).toFixed(4)),
            variant,
            bottom: variant === "sparkle" ? `${(r(6) * 60 + 20).toFixed(2)}%` : "-5%",
        };
    });
}

export default function FloatingHearts({ count = 18 }: { count?: number }) {
    const [hearts, setHearts] = useState<Heart[]>([]);

    useEffect(() => {
        setHearts(generateHearts(count));
    }, [count]);

    if (hearts.length === 0) return null;

    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {hearts.map((h) => (
                <span
                    key={h.id}
                    className={
                        h.variant === "sparkle" ? "animate-sparkle" : "animate-float-up"
                    }
                    style={
                        {
                            position: "absolute",
                            left: h.left,
                            bottom: h.bottom,
                            fontSize: `${h.size}px`,
                            opacity: h.opacity,
                            "--duration": h.duration,
                            "--delay": h.delay,
                        } as React.CSSProperties
                    }
                >
                    {h.variant === "heart" && "💖"}
                    {h.variant === "sparkle" && "✨"}
                    {h.variant === "dot" && "💗"}
                </span>
            ))}
        </div>
    );
}

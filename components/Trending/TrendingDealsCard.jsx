'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function TrendingDealCard({
    image,
    name,
    price,
    originalPrice,
    timeLeft,
    badge,
}) {
    const [time, setTime] = useState(timeLeft);

    /* ---------- LIVE COUNTDOWN ---------- */
    useEffect(() => {
        // Guard: nothing to count
        if (!timeLeft || /^0{1,2}:0{1,2}(:0{1,2})?$/.test(timeLeft)) return;

        const timer = setInterval(() => {
            setTime((prev) => {
                const parts = prev.split(':').map(Number);
                let h = parts[0] ?? 0;
                let m = parts[1] ?? 0;
                let s = parts[2] ?? parts[1] ?? 0; // handle MM:SS or HH:MM:SS

                if (s > 0) {
                    s--;
                } else if (m > 0) {
                    m--;
                    s = 59;
                } else if (h > 0) {
                    h--;
                    m = 59;
                    s = 59;
                } else {
                    clearInterval(timer);
                    return '00:00';
                }

                const formatted = [
                    h.toString().padStart(2, '0'),
                    m.toString().padStart(2, '0'),
                    s.toString().padStart(2, '0'),
                ];
                return h === 0 ? formatted.slice(1).join(':') : formatted.join(':');
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    /* ---------- RENDER ---------- */
    return (
        <div className="group relative overflow-hidden rounded-xl bg-white border border-gray-200 hover:border-blue-500/50 transition-all hover:shadow-lg">
            {/* Badge */}
            {badge && (
                <div className="absolute top-3 right-3 z-10 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
                    {badge}
                </div>
            )}

            {/* Image – Next/Image with fill */}
            <div className="relative aspect-square overflow-hidden bg-gray-50">
                <Image
                    src={image || '/placeholder.svg'}
                    alt={name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    priority   // optional – use for above‑the‑fold cards
                />
            </div>

            {/* Content */}
            <div className="p-4 space-y-3">
                <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 leading-tight">
                    {name}
                </h3>

                {/* Pricing */}
                <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-blue-600">
                        ${price.toFixed(2)}
                    </span>
                    {originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                            ${originalPrice.toFixed(2)}
                        </span>
                    )}
                </div>

                {/* Time left + clock icon */}
                <div className="flex items-center gap-1.5 text-xs text-red-600 font-medium">
                    <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                    </svg>
                    <span>Time left: {time}</span>
                </div>

                {/* CTA */}
                <button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm h-9"
                    size="sm"
                >
                    View Deal
                </button>
            </div>
        </div>
    );
}
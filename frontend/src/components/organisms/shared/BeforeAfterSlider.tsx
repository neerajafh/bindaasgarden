"use client";

import { useCallback, useRef, useState } from "react";
import { OptimizedImage } from "@/components/atoms/Typography";
import { cn } from "@/lib/utils";

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before",
  afterLabel = "After",
  className,
}: {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(98, Math.max(2, x)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    setDragging(true);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    updatePosition(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    updatePosition(e.clientX);
  };

  const onPointerUp = () => setDragging(false);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative aspect-[16/10] touch-none select-none overflow-hidden rounded-[1.75rem]",
        className
      )}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="img"
      aria-label={`Before and after comparison slider, currently at ${Math.round(position)}%`}
    >
      <OptimizedImage
        src={afterImage}
        alt={afterLabel}
        fill
        sizes="(max-width: 768px) 100vw, 80vw"
        className="object-cover"
      />

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <OptimizedImage
          src={beforeImage}
          alt={beforeLabel}
          fill
          sizes="(max-width: 768px) 100vw, 80vw"
          className="object-cover"
        />
      </div>

      <div
        className="absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.35)]"
        style={{ left: `${position}%` }}
      >
        <button
          type="button"
          aria-label="Drag to compare before and after"
          className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-white/40 bg-forest-900/80 text-white shadow-lg backdrop-blur-sm"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPosition((p) => Math.max(2, p - 2));
            if (e.key === "ArrowRight") setPosition((p) => Math.min(98, p + 2));
          }}
        >
          <span className="text-xs tracking-wider" aria-hidden>
            ⇆
          </span>
        </button>
      </div>

      <span className="absolute top-4 left-4 rounded-full bg-forest-950/70 px-3 py-1 text-xs tracking-[0.16em] text-white uppercase backdrop-blur-sm">
        {beforeLabel}
      </span>
      <span className="absolute top-4 right-4 rounded-full bg-forest-950/70 px-3 py-1 text-xs tracking-[0.16em] text-white uppercase backdrop-blur-sm">
        {afterLabel}
      </span>

      <input
        type="range"
        min={2}
        max={98}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="sr-only"
        aria-label="Before after slider position"
      />
    </div>
  );
}

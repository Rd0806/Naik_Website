"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: "power2.inOut",
          onComplete: onComplete,
        });
      },
    });

    // Spiral animation logic
    // Since drawing a complex spiral with pure stroke-dasharray on a path is ideal,
    // but for a simple "chakli" effect, a spiral path is best.

    // Create a spiral path string
    const centerX = 50;
    const centerY = 50;
    const rounds = 3;
    const points = [];
    for (let i = 0; i <= 100; i++) {
      const angle = (i / 100) * Math.PI * 2 * rounds;
      const radius = (i / 100) * 40; // Max radius 40
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      points.push(`${x},${y}`);
    }
    // Reverse points to draw from outside in or inside out?
    // Chakli usually starts from center or outside. Let's do center out.
    // Actually, let's do a predefined path for smoother look.

    // Using a simple path drawing animation
    if (circleRef.current) {
        const length = circleRef.current.getTotalLength();
        gsap.set(circleRef.current, { strokeDasharray: length, strokeDashoffset: length });

        tl.to(circleRef.current, {
            strokeDashoffset: 0,
            duration: 2,
            ease: "power1.inOut",
        });

        // Rotate the whole SVG while drawing
        tl.to(svgRef.current, {
            rotation: 360,
            duration: 2.5,
            ease: "power1.inOut",
        }, "<");
    }

  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-off-white"
    >
      <div className="relative w-24 h-24">
        <svg
          ref={svgRef}
          viewBox="0 0 100 100"
          className="w-full h-full text-saffron"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        >
            {/* A spiral path approximation */}
             <path
                ref={circleRef}
                d="M50 50
                   m 0 0
                   a 1 1 0 0 1 2 0
                   a 3 3 0 0 1 -5 0
                   a 6 6 0 0 1 10 0
                   a 10 10 0 0 1 -17 0
                   a 15 15 0 0 1 25 0
                   a 21 21 0 0 1 -35 0
                   a 28 28 0 0 1 47 0
                   "
             />
        </svg>
      </div>
    </div>
  );
}

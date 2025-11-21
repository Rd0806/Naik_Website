"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Initial reveal animation (after Loader)
    tl.fromTo(
      bgRef.current,
      { scale: 1.2, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.5, ease: "power3.out" }
    ).fromTo(
      textRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
      "-=1"
    );

    // Parallax effect on scroll
    gsap.to(bgRef.current, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Background Image/Video Placeholder */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          // Using a high-quality Unsplash placeholder for spices/cooking
          backgroundImage:
            "url('https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2670&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/30" /> {/* Overlay */}
      </div>

      {/* Hero Content */}
      <div ref={textRef} className="relative z-10 text-center max-w-4xl px-6">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-off-white mb-6 leading-tight">
          Taste the Tradition, <br />
          <span className="italic text-saffron">One Festival at a Time.</span>
        </h1>
        <p className="font-sans text-lg md:text-xl text-off-white/90 max-w-2xl mx-auto tracking-wide">
          Heritage recipes from 1985, handcrafted for the modern table.
        </p>

        <div className="mt-10">
             <button className="px-8 py-3 bg-saffron text-white font-sans font-bold tracking-wider hover:bg-turmeric transition-colors duration-300 rounded-full">
                EXPLORE THE CALENDAR
             </button>
        </div>
      </div>

       {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/70">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </div>
    </section>
  );
}

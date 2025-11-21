"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    year: "1985",
    title: "The Beginning",
    description:
      "In a small kitchen in Pune, Grandma Naik started roasting her first batch of Chivda. What began as a festive treat for neighbors soon became a local sensation.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1000&auto=format&fit=crop", // Vintage spice vibe
  },
  {
    year: "2000",
    title: "Expanding Horizons",
    description:
      "Naik’s Traditional Foods opened its first storefront. The aroma of fresh Besan Ladoo drew crowds from across the city.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1000&auto=format&fit=crop", // Indian sweets/store vibe
  },
  {
    year: "Today",
    title: "Global Heritage",
    description:
      "While we now ship globally, our recipes haven't changed by a gram. We blend 1985 heritage with 2025 standards.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1000&auto=format&fit=crop", // Modern packaging/spices
  },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the vertical line
      gsap.fromTo(
        lineRef.current,
        { height: "0%" },
        {
          height: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: true,
          },
        }
      );

      // Animate each milestone
      const items = gsap.utils.toArray(".milestone-item");
      items.forEach((item: any, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative py-24 px-6 bg-off-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl text-clay-dark mb-4">
            Our Journey
          </h2>
          <p className="font-sans text-lg text-charcoal/70 max-w-2xl mx-auto">
            From a humble kitchen to your home, tracing the aroma of tradition.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-0.5 bg-clay/30 h-full top-0">
             <div ref={lineRef} className="w-full bg-saffron h-0"></div>
          </div>

          <div className="space-y-24">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`milestone-item relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Image Side */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-xl">
                    <Image
                      src={milestone.image}
                      alt={milestone.title}
                      fill
                      className="object-cover grayscale hover:grayscale-0 transition-all duration-700 transform hover:scale-105"
                    />
                  </div>
                </div>

                {/* Center Point */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-turmeric rounded-full border-4 border-off-white z-10"></div>

                {/* Text Side */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12 text-left">
                  <span className="font-serif text-6xl text-clay/20 absolute -top-10 left-12 md:left-auto select-none z-0">
                    {milestone.year}
                  </span>
                  <div className="relative z-10">
                     <h3 className="font-serif text-3xl text-charcoal mb-4">{milestone.title}</h3>
                     <p className="font-sans text-charcoal/80 leading-relaxed">
                       {milestone.description}
                     </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

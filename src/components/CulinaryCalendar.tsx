"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Data Structure
type Food = {
  name: string;
  image: string; // Placeholder URL
};

type Festival = {
  name: string;
  foods: Food[];
};

type MonthData = {
  name: string;
  festivals: Festival[];
};

const calendarData: MonthData[] = [
  {
    name: "JAN / FEB",
    festivals: [
      {
        name: "Makar Sankranti",
        foods: [
          { name: "Tilgul", image: "https://images.unsplash.com/photo-1589978436927-54187c8c913f?q=80&w=500" }, // Sesame
          { name: "Sesame Ladoo", image: "https://images.unsplash.com/photo-1547956731-a112c9cb859c?q=80&w=500" },
        ],
      },
    ],
  },
  {
    name: "MAR / APR",
    festivals: [
      {
        name: "Holi",
        foods: [
          { name: "Thandai Mix", image: "https://images.unsplash.com/photo-1514945565588-c61e20c5a02c?q=80&w=500" }, // Drink/spice
          { name: "Puran Poli", image: "https://images.unsplash.com/photo-1631865063835-56048b71b0f6?q=80&w=500" }, // Flatbread
        ],
      },
    ],
  },
  {
    name: "AUG / SEP",
    festivals: [
      {
        name: "Ganesh Chaturthi",
        foods: [
          { name: "Modak", image: "https://images.unsplash.com/photo-1631277238754-487363a95a09?q=80&w=500" }, // Sweet dumpling
          { name: "Puran Poli Kit", image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=500" },
        ],
      },
    ],
  },
  {
    name: "OCT / NOV",
    festivals: [
      {
        name: "Diwali",
        foods: [
          { name: "Chakli", image: "https://images.unsplash.com/photo-1606491956689-2ea28c674675?q=80&w=500" }, // Spiral snack
          { name: "Chivda", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=500" }, // Mixture
          { name: "Karanji", image: "https://images.unsplash.com/photo-1605333571955-3b5b7100d211?q=80&w=500" },
        ],
      },
    ],
  },
];

export default function CulinaryCalendar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const monthRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<number | null>(null);
  const touchEndRef = useRef<number | null>(null);

  // Handling animations when month changes
  useEffect(() => {
     if (!detailsRef.current) return;

     // Animate content OUT
     const tl = gsap.timeline();

     tl.fromTo(detailsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
     );

  }, [activeIndex]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % calendarData.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + calendarData.length) % calendarData.length);
  };

  const activeMonth = calendarData[activeIndex];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchEndRef.current = null;
    touchStartRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartRef.current || !touchEndRef.current) return;

    const distance = touchStartRef.current - touchEndRef.current;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  return (
    <section
      className="min-h-screen bg-charcoal text-off-white py-20 px-4 relative overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
       {/* Background decorative element - Rotating Wheel Hint */}
       <div className="absolute -right-20 top-1/4 w-[500px] h-[500px] border border-white/10 rounded-full opacity-20 pointer-events-none animate-[spin_60s_linear_infinite]"></div>

       <div className="max-w-7xl mx-auto relative z-10 h-full flex flex-col justify-center">
          <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-5xl text-saffron mb-2">Culinary Calendar</h2>
              <p className="font-sans text-white/60">Explore the seasons of taste.</p>
          </div>

          {/* Level 1: The Timeline / Month Selector */}
          <div className="flex items-center justify-center gap-8 mb-16">
              <button onClick={handlePrev} className="p-3 hover:bg-white/10 rounded-full transition-all group">
                  <ChevronLeft className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </button>

              <div className="w-64 text-center overflow-hidden">
                  <h3 ref={monthRef} key={activeMonth.name} className="font-serif text-5xl md:text-6xl animate-in slide-in-from-bottom-4 duration-500">
                      {activeMonth.name}
                  </h3>
              </div>

              <button onClick={handleNext} className="p-3 hover:bg-white/10 rounded-full transition-all group">
                  <ChevronRight className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </button>
          </div>

          {/* Level 2 & 3: Festivals & Foods */}
          <div ref={detailsRef} key={`details-${activeIndex}`} className="grid grid-cols-1 lg:grid-cols-12 gap-12">

             {/* Festival Info */}
             <div className="lg:col-span-4 flex flex-col justify-center lg:text-right border-l-4 lg:border-l-0 lg:border-r-4 border-saffron pl-6 lg:pr-6 lg:pl-0">
                 {activeMonth.festivals.map((festival, idx) => (
                     <div key={idx} className="mb-8 last:mb-0">
                         <h4 className="font-serif text-3xl text-turmeric mb-2">{festival.name}</h4>
                         <p className="font-sans text-white/70">
                             Celebrate with our handcrafted delicacies specially prepared for {festival.name}.
                         </p>
                     </div>
                 ))}
             </div>

             {/* Foods Display */}
             <div className="lg:col-span-8">
                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                     {activeMonth.festivals.flatMap(f => f.foods).map((food, idx) => (
                         <div
                            key={idx}
                            className="group relative aspect-square bg-white/5 rounded-lg overflow-hidden cursor-pointer hover:bg-white/10 transition-all duration-300"
                         >
                             <div className="absolute inset-0">
                                 <img
                                    src={food.image}
                                    alt={food.name}
                                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                                 />
                             </div>
                             <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-6 flex flex-col justify-end">
                                 <h5 className="font-serif text-xl text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                     {food.name}
                                 </h5>
                                 <span className="text-xs font-sans text-saffron opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2">
                                     VIEW PRODUCT →
                                 </span>
                             </div>
                         </div>
                     ))}
                 </div>
             </div>
          </div>
       </div>

       {/* Mobile Swipe Indicator */}
       <div className="absolute bottom-6 left-0 w-full text-center text-white/30 text-sm font-sans lg:hidden">
           Swipe to explore months
       </div>
    </section>
  );
}

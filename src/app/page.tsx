"use client";

import { useState } from "react";
import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import About from "@/components/About";
import CulinaryCalendar from "@/components/CulinaryCalendar";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="relative">
      {loading && <Loader onComplete={() => setLoading(false)} />}

      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <Hero />
        <About />
        <CulinaryCalendar />

        {/* Footer Stub */}
        <footer className="bg-charcoal py-12 text-center text-white/50 font-sans text-sm border-t border-white/10">
            <p>&copy; 2025 Naik’s Traditional Foods. Established 1985.</p>
        </footer>
      </div>
    </main>
  );
}

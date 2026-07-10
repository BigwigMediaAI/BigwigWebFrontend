"use client";

import Image from "next/image";
import { Play, BarChart2, TrendingUp } from "lucide-react";
import { useState } from "react";
import PopupForm from "./Popup";
import { Reveal } from "./Experience";

export default function WhyChooseUs() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <section className="commitment-scene relative bg-black overflow-hidden py-20 md:py-32 ">
      {/* BACKGROUND STARS */}
      <div className=" absolute inset-0 pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={i}
            className="absolute w-[1px] h-[1px] bg-white opacity-40"
            style={{
              top: `${(i * 41) % 97}%`,
              left: `${(i * 67) % 99}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-11/12 md:w-5/6 max-w-7xl mx-auto px-2 grid lg:grid-cols-2 gap-20 items-center">
        {/* LEFT CONTENT */}
        <Reveal>
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm">
            Why Choose Us
          </span>

          <h2 className="text-[var(--primary-color)] text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
            Your Success
          </h2>
          <h3 className="mt-3 text-[var(--secondary-color)] italic font-serif text-4xl md:text-5xl">
            Our Commitment
          </h3>

          <p className="mt-6 text-gray-400 max-w-lg">
            Our team of skilled content creators develops engaging informative
            content that resonates with your target audience. By optimizing
            social media profiles and creating shareable content.
          </p>

          <div className="mt-10">
            <button onClick={() => setIsPopupOpen(true)} className="cta-wrap">
              <span className="cta-border"></span>
              <span className="cta-inner">Get Started Today</span>
            </button>
          </div>
        </Reveal>

        {/* RIGHT ORBITAL SYSTEM */}
        <Reveal delay={140} className="relative lg:flex justify-center items-center hidden commitment-orbit">
          {/* ORBIT RING */}
          <div className="absolute w-[420px] h-[420px] rounded-full border border-blue-500/30 animate-spin-slow" />

          {/* YOUTUBE ICON */}
          <div className="absolute orbit orbit-youtube">
            <div className="orbit-icon bg-white/10 backdrop-blur border border-white/20">
              <Play className="text-white" />
            </div>
          </div>

          {/* DRIVE ICON */}
          <div className="absolute orbit orbit-drive">
            <div className="orbit-icon bg-white/10 backdrop-blur border border-white/20">
              <Image src="/1.svg" alt="Drive" width={22} height={22} />
            </div>
          </div>

          {/* CARD: MARKET VALUE */}
          <div className="absolute left-0 bg-[#121a23] rounded-2xl p-6 w-48 shadow-xl">
            <BarChart2 className="text-blue-400 mb-3" />
            <h4 className="text-white text-3xl font-semibold">87%</h4>
            <p className="text-gray-400 text-sm">Market Value</p>
          </div>

          {/* CARD: DATA BACKED */}
          <div className="absolute top-0 right-0 bg-[#121a23] rounded-2xl p-6 w-64 shadow-xl">
            <h4 className="text-white text-lg mb-4">Data-Backed Marketing</h4>
            <div className="flex gap-3 items-end h-28">
              {[40, 55, 70, 85, 100].map((h, i) => (
                <div
                  key={i}
                  className="w-8 rounded bg-blue-500"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          {/* CARD: INCREASE */}
          <div className="absolute bottom-0 right-10 bg-[#121a23] rounded-2xl p-6 w-64 shadow-xl">
            <TrendingUp className="text-blue-400 mb-3" />
            <h4 className="text-white text-3xl font-semibold">87%</h4>
            <p className="text-gray-400 text-sm">Increase</p>
          </div>
        </Reveal>
      </div>
      <PopupForm isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </section>
  );
}

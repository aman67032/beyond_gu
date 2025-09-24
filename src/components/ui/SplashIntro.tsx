"use client";

import React from "react";
import { Bungee } from "next/font/google";

const funky = Bungee({ subsets: ["latin"], weight: "400" });

export default function SplashIntro() {
  return (
    <div className="fixed inset-0 z-[1000] flex items-stretch justify-center p-0 sm:p-0" style={{
      background:
        "radial-gradient(1200px 600px at 10% 10%, rgba(255,255,255,0.20), transparent), radial-gradient(1000px 500px at 90% 20%, rgba(255,255,255,0.18), transparent), linear-gradient(180deg, #0b0d10 0%, #0b0d10 60%)",
    }}>
      <div className="w-full h-full relative">
        <div className="p-[2px] rounded-none sm:rounded-2xl h-full" style={{
          background:
            "linear-gradient(135deg, rgba(59,130,246,0.8), rgba(249,115,22,0.8), rgba(239,68,68,0.8))",
          boxShadow: "0 10px 40px rgba(59,130,246,0.2), 0 20px 60px rgba(249,115,22,0.15)",
        }}>
          <div className="glass card relative overflow-hidden rounded-none sm:rounded-2xl h-full flex flex-col">
        <div className="absolute -top-24 -right-24 w-[360px] h-[360px] rounded-full" style={{
          background: "conic-gradient(from 90deg, var(--blue-600), var(--orange-600), var(--red-600), var(--blue-600))",
          filter: "blur(40px)", opacity: 0.55,
        }} />
        <div className="absolute -bottom-24 -left-24 w-[300px] h-[300px] rounded-full" style={{
          background: "conic-gradient(from 0deg, #ffffffdd, var(--orange-600), #ffffffaa)",
          filter: "blur(36px)", opacity: 0.45,
        }} />

            <div className="flex flex-col items-center text-center gap-4 py-6 sm:py-10 relative flex-1">
              <h1 className={`text-[30px] sm:text-6xl font-extrabold tracking-tight ${funky.className}`}>
            <span style={{
              background: "linear-gradient(90deg, #ffffff, var(--blue-500), var(--orange-500), var(--red-500))",
              WebkitBackgroundClip: "text",
              color: "transparent",
              textShadow: "0 2px 20px rgba(255,255,255,0.3)",
            }}>BeyondGrades</span>
              </h1>
              <p className="opacity-95 max-w-[64ch] text-base sm:text-xl text-white">
                We help students and teams grow through events, feedback, and AI-driven insights.
              </p>

              <div className="rounded-xl overflow-hidden border border-white/20 bg-white/10 backdrop-blur-md shadow-[0_10px_30px_rgba(59,130,246,0.25)] w-[92%] sm:w-[90%] mx-auto">
                <img src="/brand/mind.svg" alt="Founder / Mind behind app" className="w-full max-h-56 sm:max-h-72 object-cover" />
              </div>

              <div className="grid sm:grid-cols-2 gap-3 w-full mt-4">
                <div className="rounded-xl p-4 bg-white/12 border border-white/20 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: "var(--blue-500)" }} />
                    <h3 className="font-semibold text-white">What we do</h3>
                  </div>
                  <ul className="list-disc pl-5 text-sm opacity-95 text-left text-white">
                    <li>Discover and track events</li>
                    <li>Collect peer feedback</li>
                    <li>Visualize skills and growth</li>
                    <li>Get AI suggestions to improve</li>
                  </ul>
                </div>
                <div className="rounded-xl p-4 bg-white/12 border border-white/20 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: "var(--orange-500)" }} />
                    <h3 className="font-semibold text-white">Who we are</h3>
                  </div>
                  <p className="text-sm opacity-95 text-left text-white">
                    A small, passionate group building tools for learning, collaboration, and campus culture.
                  </p>
                </div>
              </div>

              <div className="w-full rounded-xl p-4 bg-white/12 border border-white/20 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: "var(--red-500)" }} />
                  <h3 className="font-semibold text-white">Makers</h3>
                </div>
                <ul className="text-sm opacity-95 grid gap-1 text-left text-white">
                  <li>Riya Patel — Product & Design</li>
                  <li>Arjun Verma — Frontend</li>
                  <li>Kavya — Community</li>
                  <li>Harsh — Platform</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



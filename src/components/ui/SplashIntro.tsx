"use client";

import React from "react";

export default function SplashIntro() {
  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6" style={{
      background:
        "radial-gradient(1200px 600px at 10% 10%, rgba(255,255,255,0.14), transparent), radial-gradient(1000px 500px at 90% 20%, rgba(255,255,255,0.12), transparent), linear-gradient(180deg, #0b0d10 0%, #0b0d10 60%)",
    }}>
      <div className="max-w-[680px] w-full glass card relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[360px] h-[360px] rounded-full" style={{
          background: "conic-gradient(from 90deg, var(--blue-600), var(--orange-600), var(--red-600), var(--blue-600))",
          filter: "blur(40px)", opacity: 0.4,
        }} />
        <div className="absolute -bottom-24 -left-24 w-[300px] h-[300px] rounded-full" style={{
          background: "conic-gradient(from 0deg, #ffffffaa, var(--orange-600), #ffffff88)",
          filter: "blur(36px)", opacity: 0.3,
        }} />

        <div className="flex flex-col items-center text-center gap-4 py-4 relative">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            <span style={{
              background: "linear-gradient(90deg, var(--blue-500), var(--orange-500), var(--red-500))",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}>Beyond</span>
          </h1>
          <p className="opacity-90 max-w-[52ch]">
            We help students and teams grow through events, feedback, and AI-driven insights.
          </p>

          <div className="rounded-xl overflow-hidden border border-white/10">
            <img src="/brand/mind.svg" alt="Founder / Mind behind app" className="w-full max-h-56 object-cover" />
          </div>

          <div className="grid sm:grid-cols-2 gap-3 w-full mt-2">
            <div className="glass card">
              <h3 className="font-semibold mb-1">What we do</h3>
              <ul className="list-disc pl-5 text-sm opacity-90 text-left">
                <li>Discover and track events</li>
                <li>Collect peer feedback</li>
                <li>Visualize skills and growth</li>
                <li>Get AI suggestions to improve</li>
              </ul>
            </div>
            <div className="glass card">
              <h3 className="font-semibold mb-1">Who we are</h3>
              <p className="text-sm opacity-90 text-left">
                A small, passionate group building tools for learning, collaboration, and campus culture.
              </p>
            </div>
          </div>

          <div className="w-full glass card">
            <h3 className="font-semibold mb-1">Makers</h3>
            <ul className="text-sm opacity-90 grid gap-1 text-left">
              <li>Riya Patel — Product & Design</li>
              <li>Arjun Verma — Frontend</li>
              <li>Kavya — Community</li>
              <li>Harsh — Platform</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}



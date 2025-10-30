"use client";

import React from "react";

interface Stat {
  number: string;
  label: string;
}

interface StatsSectionProps {
  className?: string;
}

const statsData: Stat[] = [
  { number: "10K+", label: "Problems Solved" },
  { number: "5K+", label: "Active Users" },
  { number: "500+", label: "Interview Experiences" },
  { number: "50+", label: "Companies Covered" },
];

const StatsSection: React.FC<StatsSectionProps> = ({ className = "" }) => {
  return (
    <section className={`relative z-10 py-20 ${className}`}>
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto pointer-events-auto">
          {statsData.map((stat, index) => (
            <div
              key={index}
              className="text-center bg-white/5 backdrop-blur-sm border border-green-500/20 rounded-xl p-6 hover:bg-white/10 hover:border-green-500/40 transition-all duration-300 hover:scale-105"
              style={{
                animation: `fadeInUp 0.8s ease-out ${0.8 + index * 0.1}s both`,
              }}
            >
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

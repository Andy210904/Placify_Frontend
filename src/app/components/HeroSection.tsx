"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Github, Star } from "lucide-react";

interface HeroSectionProps {
  className?: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({ className = "" }) => {
  return (
    <section
      className={`relative pt-32 pb-20 min-h-screen flex items-center ${className}`}
    >
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto absolute inset-0 flex flex-col justify-center items-center">
          <div className="absolute top-20  inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-green-500/30 rounded-full px-4 py-2 mb-8">
            <Star className="h-4 w-4 text-green-400" />
            <span className="text-sm text-gray-300">
              Your Ultimate Coding Interview Platform
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-white via-green-100 to-emerald-100 bg-clip-text text-transparent leading-tight">
            Master Your
            <br />
            <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Coding Journey
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Practice DSA problems, learn from real interview experiences, and
            build your skills on our interactive coding platform designed for
            success.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link 
              href="/register"
              className=" pointer-events-auto group bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-xl hover:shadow-green-500/25 transition-all duration-300 hover:scale-105 flex items-center space-x-2"
            >
              <span>Start Practicing</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="group border-2 border-green-500/30 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-500/10 hover:border-green-500/50 transition-all duration-300 hover:scale-105 flex items-center space-x-2">
              <Github className="h-5 w-5" />
              <span>View on GitHub</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

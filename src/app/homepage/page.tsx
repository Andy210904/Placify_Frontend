"use client";

import React from "react";
import { Code, Users, BookOpen, Zap } from "lucide-react";
import FeatureCard from "../components/FeatureCard";
import Navigation from "../components/Navigation";
import HeroSection from "../components/HeroSection";
import StatsSection from "../components/StatsSection";
import PixelBlast from "@/components/PixelBlast.jsx";
import DarkVeil from "@/components/DarkVeil.jsx";
import Hyperspeed from "@/components/Hyperspeed.jsx";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen relative bg-black">
      {/* CSS-only parallax PixelBlast background */}
      <div className="fixed inset-0 z-20 overflow-hidden will-change-transform">
        <div
          className="absolute inset-0 will-change-transform parallax-bg"
          style={{
            height: "140vh",
            top: "-30vh",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed", // This creates the parallax effect
            backgroundPosition: "center",
          }}
        >
          {/* <PixelBlast
            variant="circle"
            pixelSize={5}
            color="#00BF00" // green color
            patternScale={5}
            patternDensity={1.2}
            pixelSizeJitter={0.5}
            enableRipples
            liquid
            liquidRadius={0.5}
            liquidStrength={0.2}
            liquidWobbleSpeed={0.1}
            rippleSpeed={0.4}
            rippleThickness={0.12}
            rippleIntensityScale={1.5}
            speed={0.5}
            edgeFade={0.1}
            transparent
            className="w-full h-full opacity-80"
            style={{}}
          /> */}
          {/* <DarkVeil /> */}
          <Hyperspeed
            effectOptions={{
              onSpeedUp: () => {},
              onSlowDown: () => {},
              distortion: "turbulentDistortion",
              length: 400,
              roadWidth: 10,
              islandWidth: 2,
              lanesPerRoad: 4,
              fov: 90,
              fovSpeedUp: 150,
              speedUp: 2,
              carLightsFade: 0.4,
              totalSideLightSticks: 20,
              lightPairsPerRoadWay: 40,
              shoulderLinesWidthPercentage: 0.05,
              brokenLinesWidthPercentage: 0.1,
              brokenLinesLengthPercentage: 0.5,
              lightStickWidth: [0.12, 0.5],
              lightStickHeight: [1.3, 1.7],
              movingAwaySpeed: [60, 80],
              movingCloserSpeed: [-120, -160],
              carLightsLength: [400 * 0.03, 400 * 0.2],
              carLightsRadius: [0.05, 0.14],
              carWidthPercentage: [0.3, 0.5],
              carShiftX: [-0.8, 0.8],
              carFloorSeparation: [0, 5],
              colors: {
                roadColor: 0x080808,
                islandColor: 0x0a0a0a,
                background: 0x000000,
                shoulderLines: 0xffffff,
                brokenLines: 0xffffff,
                leftCars: [0xd856bf, 0x6750a2, 0xc247ac],
                rightCars: [0x03b3c3, 0x0e5ea5, 0x324555],
                sticks: 0x03b3c3,
              },
            }}
          />
        </div>
      </div>

      {/* Navigation - highest z-index */}
      <div className="relative z-50">
        <Navigation />
      </div>

      {/* Content sections - only specific elements have higher z-index */}
      <div className="relative z-40 pointer-events-none">
        <HeroSection />

        <section id="features" className="relative py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16 relative z-30">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 bg-black/20 backdrop-blur-sm rounded-lg px-6 py-4 inline-block">
                Everything You Need to
                <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  <br /> Succeed
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto bg-black/20 backdrop-blur-sm rounded-lg px-6 py-4">
                Our comprehensive platform combines practice, learning, and
                real-world insights
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="relative z-30">
                <FeatureCard
                  icon={<Code className="h-12 w-12" />}
                  title="Interactive Coding Platform"
                  description="Practice with hundreds of coding problems, from beginner to advanced. Our built-in editor supports multiple languages with real-time feedback."
                  delay={0.2}
                  link="/problemset"
                />
              </div>
              <div className="relative z-30">
                <FeatureCard
                  icon={<Users className="h-12 w-12" />}
                  title="Interview Experiences"
                  description="Learn from real interview experiences shared by the community. Get insights into company-specific questions and interview processes."
                  delay={0.4}
                  link="/interview"
                />
              </div>
              <div className="relative z-30">
                <FeatureCard
                  icon={<BookOpen className="h-12 w-12" />}
                  title="DSA Learning Path"
                  description="Follow our structured learning path with visual flowcharts, detailed explanations, and progressive difficulty levels."
                  delay={0.6}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="relative z-30">
          <StatsSection />
        </div>

        <section className="relative py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-green-500/10 to-emerald-500/10 backdrop-blur-sm border border-green-500/20 rounded-2xl p-12 relative z-30">
              <Zap className="h-16 w-16 text-green-400 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Level Up Your Skills?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Join thousands of developers who have already transformed their
                coding interviews with our platform.
              </p>
              <button className="pointer-events-auto bg-gradient-to-r from-green-500 to-emerald-600 text-white px-10 py-4 rounded-xl text-lg font-semibold hover:shadow-xl hover:shadow-green-500/25 transition-all duration-300 hover:scale-105">
                Start Your Journey Today
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;

"use client";

import React from "react";
import Link from "next/link";
import { Code } from "lucide-react";

interface NavigationProps {
  className?: string;
}

const Navigation: React.FC<NavigationProps> = ({ className = "" }) => {
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-lg border-b border-white/10 ${className}`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity duration-300">
            <Code className="h-8 w-8 text-green-400" />
            <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Placify
            </span>
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/problemset"
              className="text-gray-300 hover:text-green-300 transition-colors duration-300"
            >
              Problem Set
            </Link>
            <Link
              href="/interview"
              className="text-gray-300 hover:text-green-300 transition-colors duration-300"
            >
              Interview Experience
            </Link>
            <Link
              href="/about"
              className="text-gray-300 hover:text-green-300 transition-colors duration-300"
            >
              About
            </Link>
            <Link
              href="/login"
              className="text-gray-300 hover:text-green-300 transition-colors duration-300"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300 hover:scale-105"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

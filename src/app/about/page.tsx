"use client";

import React from "react";
import Link from "next/link";
import { 
  Code, 
  Target, 
  Users, 
  Zap, 
  Award, 
  BookOpen, 
  Heart, 
  Globe,
  Github,
  Linkedin,
  Twitter,
  Mail
} from "lucide-react";
import Navigation from "../components/Navigation";

const AboutPage = () => {
  const features = [
    {
      icon: <Code className="h-8 w-8 text-green-400" />,
      title: "Interactive Coding",
      description: "Practice with real-time code execution and instant feedback on your solutions."
    },
    {
      icon: <Target className="h-8 w-8 text-blue-400" />,
      title: "Curated Problems",
      description: "Hand-picked DSA problems from top companies and coding interviews."
    },
    {
      icon: <Users className="h-8 w-8 text-purple-400" />,
      title: "Community Driven",
      description: "Learn from real interview experiences shared by our community."
    },
    {
      icon: <Zap className="h-8 w-8 text-yellow-400" />,
      title: "Fast Performance",
      description: "Lightning-fast platform built for seamless coding experience."
    }
  ];

  const stats = [
    { number: "10K+", label: "Problems Solved" },
    { number: "5K+", label: "Active Users" },
    { number: "500+", label: "Interview Experiences" },
    { number: "50+", label: "Company Questions" }
  ];

  const teamMembers = [
    {
      name: "Aditya Dhane",
      role: "Full Stack Developer",
      image: "/api/placeholder/150/150",
      bio: "Former Software Engineer at Google with 8+ years of experience in building scalable platforms.",
      social: {
        linkedin: "#",
        twitter: "#",
        github: "#"
      }
    },
    {
      name: "Divyanshu Kumar",
      role: "Backend Developer",
      image: "/api/placeholder/150/150",
      bio: "Ex-Meta engineer passionate about creating tools that help developers grow their skills.",
      social: {
        linkedin: "#",
        twitter: "#",
        github: "#"
      }
    },
    {
      name: "Jayasri Jayapal",
      role: "Backend Developer",
      image: "/api/placeholder/150/150",
      bio: "Full-stack developer with expertise in building interactive coding platforms.",
      social: {
        linkedin: "#",
        twitter: "#",
        github: "#"
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-green-500/30 rounded-full px-4 py-2 mb-8">
              <Heart className="h-4 w-4 text-green-400" />
              <span className="text-sm text-gray-300">Built with passion for developers</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white via-green-100 to-emerald-100 bg-clip-text text-transparent leading-tight">
              About
              <br />
              <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Placify
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Empowering developers worldwide with the tools and knowledge needed to ace coding interviews and advance their careers.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                Our Mission
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                We believe that everyone deserves access to high-quality coding interview preparation. 
                Our platform bridges the gap between learning algorithms and landing your dream job by 
                providing real interview experiences, curated problems, and a supportive community.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8">
                <Globe className="h-12 w-12 text-green-400 mb-4" />
                <h3 className="text-2xl font-bold mb-4">Global Impact</h3>
                <p className="text-gray-300 leading-relaxed">
                  We&apos;re helping developers from over 50 countries improve their coding skills 
                  and secure positions at top tech companies worldwide.
                </p>
              </div>
              
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8">
                <BookOpen className="h-12 w-12 text-blue-400 mb-4" />
                <h3 className="text-2xl font-bold mb-4">Continuous Learning</h3>
                <p className="text-gray-300 leading-relaxed">
                  Our platform evolves with the industry, constantly updating with new problems, 
                  interview patterns, and learning resources.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              What Makes Us Different
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              We&apos;re not just another coding platform. We&apos;re a comprehensive interview preparation ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-green-500/30 transition-all duration-300 hover:transform hover:scale-105">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Platform Statistics
            </h2>
            <p className="text-lg text-gray-300">Numbers that showcase our growing community</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              The passionate individuals behind Placify, working to make coding interviews accessible to everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 text-center hover:border-green-500/30 transition-all duration-300">
                <div className="w-24 h-24 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{member.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-green-400 mb-4">{member.role}</p>
                <p className="text-gray-300 text-sm mb-6 leading-relaxed">{member.bio}</p>
                
                <div className="flex justify-center space-x-4">
                  <a href={member.social.linkedin} className="text-gray-400 hover:text-green-400 transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a href={member.social.twitter} className="text-gray-400 hover:text-green-400 transition-colors">
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a href={member.social.github} className="text-gray-400 hover:text-green-400 transition-colors">
                    <Github className="h-5 w-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                Our Values
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <Award className="h-12 w-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Excellence</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  We strive for the highest quality in everything we build and deliver.
                </p>
              </div>
              
              <div className="text-center">
                <Users className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Community</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  We believe in the power of community and collaborative learning.
                </p>
              </div>
              
              <div className="text-center">
                <Heart className="h-12 w-12 text-red-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Accessibility</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Quality education should be accessible to everyone, everywhere.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-r from-green-500/20 to-emerald-600/20 backdrop-blur-sm border border-green-500/30 rounded-3xl p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Ready to Start Your Journey?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of developers who have improved their coding skills and landed their dream jobs with Placify.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/register"
                className="group bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-xl hover:shadow-green-500/25 transition-all duration-300 hover:scale-105 flex items-center space-x-2"
              >
                <span>Get Started Today</span>
              </Link>
              
              <Link
                href="/problemset"
                className="group border-2 border-green-500/30 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-500/10 hover:border-green-500/50 transition-all duration-300 hover:scale-105"
              >
                Browse Problems
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Get in Touch
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Have questions or feedback? We&apos;d love to hear from you.
            </p>
            
            <div className="flex justify-center space-x-6">
              <a
                href="mailto:hello@placify.dev"
                className="flex items-center space-x-2 text-gray-300 hover:text-green-400 transition-colors"
              >
                <Mail className="h-5 w-5" />
                <span>hello@placify.dev</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
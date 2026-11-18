"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Utensils,
  ShoppingBag,
  Heart,
  GraduationCap,
  Home as HomeIcon,
  Settings,
  Camera,
  Car,
  Search,
} from "lucide-react";
import { Toaster } from "react-hot-toast";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Chatbot from "@/components/Chatbot";
import FloatingChatButton from "@/components/FloatingChatButton";

const categories = [
  { name: "Food & Beverages", slug: "food-and-beverages", icon: Utensils },
  { name: "Fashion & Lifestyle", slug: "fashion-and-lifestyle", icon: ShoppingBag },
  { name: "Health & Wellness", slug: "health-and-wellness", icon: Heart },
  { name: "Education & Skills", slug: "education-and-skills", icon: GraduationCap },
  { name: "Home & Decor", slug: "home-and-decor", icon: HomeIcon },
  { name: "Services & Tech", slug: "services-and-tech", icon: Settings },
  { name: "Events & Media", slug: "events-and-media", icon: Camera },
  { name: "Automobiles", slug: "automobiles", icon: Car },
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Toaster position="top-center" reverseOrder={false} />

      <Navbar />

      {/* 🌈 HERO SECTION - Perfectly sized to 100vh so cards are fully visible & footer stays below fold */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#faf5ff] to-[#fff1f2] h-screen min-h-[640px] flex flex-col justify-between pt-16 md:pt-20 pb-4 md:pb-6">
        {/* 🔮 Animated Gradient Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000" />
        </div>

        <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full flex-grow flex flex-col justify-between items-center">
          {/* Top/Center: Larger Logo, Title, Subtitle, and Search Bar */}
          <div className="w-full flex flex-col items-center justify-center flex-grow my-auto pt-1 pb-3">
            {/* Increased Size Circular Logo */}
            <div className="relative group mb-3">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 lg:w-56 lg:h-56 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-white">
                <Image
                  src="/boalogo.svg"
                  alt="Best Of Amravati Logo"
                  fill
                  className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                  priority
                />
              </div>
            </div>

            {/* Title & Subtitle */}
            <div className="text-center mb-3">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
                <span className="bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Search what best in Amravati
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1">
                Discover top local business categories
              </p>
            </div>

            {/* 🔍 SEARCH BAR */}
            <div className="relative w-full max-w-lg">
              <div className="flex items-center bg-white border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-shadow px-4 py-2.5 md:py-3">
                <Search className="h-4 w-4 md:h-5 md:w-5 text-gray-400 mr-2.5 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search business categories"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowDropdown(true);
                  }}
                  onFocus={() => setShowDropdown(true)}
                  onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
                  className="w-full outline-none text-sm text-gray-700 bg-transparent"
                />
              </div>

              {/* Dropdown */}
              {showDropdown && query && (
                <div className="absolute mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden z-20">
                  {filteredCategories.length > 0 ? (
                    filteredCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/localbusinesspromotion/${cat.slug}`}
                        onClick={() => setShowDropdown(false)}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-purple-50 transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-sm text-gray-400 text-center">
                      No results found
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* 🧩 CATEGORY GRID - Always display all categories */}
          <div className="w-full pb-1 sm:pb-2">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 w-full">
              {categories.map(({ slug, name, icon: Icon }) => (
                <Link
                  key={slug}
                  href={`/localbusinesspromotion/${slug}`}
                  className="group bg-white rounded-2xl border border-gray-200/90 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center py-6 sm:py-7 px-2 min-h-[110px] sm:min-h-[124px]"
                >
                  <Icon className="h-8 w-8 text-purple-600 group-hover:text-pink-500 mb-2.5 transition-all group-hover:scale-110" />
                  <span className="text-xs sm:text-[13px] font-semibold text-gray-700 text-center leading-snug line-clamp-2">
                    {name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </main>
      </section>

      {/* Footer is below the 100vh fold, requiring scroll to see */}
      <Footer />

      {/* Chatbot Integration */}
      <FloatingChatButton onClick={() => setIsChatOpen(true)} />

      <Chatbot 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
      />
    </div>
  );
}

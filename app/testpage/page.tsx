"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Toaster, toast } from "react-hot-toast";
import {
  FaVideo,
  FaCamera,
  FaCheckCircle,
  FaTrophy,
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowRight,
  FaCopy,
  FaCheck,
  FaShieldAlt,
  FaLaptopCode,
  FaBullhorn,
  FaBalanceScale,
  FaQrcode,
  FaCrown,
  FaGem,
  FaUsers,
  FaRocket,
} from "react-icons/fa";
import {
  Sparkles,
  TrendingUp,
  Award,
  Eye,
  Building2,
  Share2,
  Check,
  Play,
  Calendar,
  FileText,
  MapPin,
  HelpCircle,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import FloatingChatButton from "@/components/FloatingChatButton";

export default function ProfessionalTestPage() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>("Business Package");
  const [shootType, setShootType] = useState<"iphone" | "camera">("iphone");
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    businessName: "",
    ownerName: "",
    phone: "",
    email: "",
    category: "",
    selectedPackage: "Business Package (₹1,20,000/yr)",
    agreedToTerms: true,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const copyUpi = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedUpi(true);
    toast.success("UPI ID copied to clipboard!");
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const loadingToast = toast.loading("Submitting booking request...");

    try {
      await new Promise((res) => setTimeout(res, 1200));
      toast.dismiss(loadingToast);
      toast.success("Slot request submitted. Our team will contact you shortly.");
      setFormData({
        businessName: "",
        ownerName: "",
        phone: "",
        email: "",
        category: "",
        selectedPackage: "Business Package (₹1,20,000/yr)",
        agreedToTerms: true,
      });
    } catch {
      toast.dismiss(loadingToast);
      toast.error("Submission failed. Please call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 4 Packages from PDF Page 2
  const pricingTiers = [
    {
      name: "Starting Package",
      subtitle: "Single Campaign Shoot",
      price: shootType === "iphone" ? "₹10,000" : "₹15,000",
      cycle: "per reel ad",
      views: "3,00,000 Views",
      viewsColor: "text-purple-600 bg-purple-50 border-purple-200",
      exclusivity: "Standard Shoot",
      exclusivityBadge: "text-purple-700 bg-purple-50 border-purple-200",
      features: [
        "15–30 sec creative reel ad",
        "Scripting & voice-over included",
        "Tag & collaboration on page",
        "Instagram, Facebook & YouTube",
        "Raw video file delivered to you",
        "Caption & hashtag strategy",
      ],
      accentBar: "bg-purple-500",
      recommended: false,
    },
    {
      name: "Basic Package",
      subtitle: "Annual Category Presence",
      price: "₹60,000",
      cycle: "per year",
      views: "24,00,000 (2.4M) Views",
      viewsColor: "text-blue-600 bg-blue-50 border-blue-200",
      exclusivity: "Category Exclusivity: 05 Brands",
      exclusivityBadge: "text-blue-700 bg-blue-50 border-blue-200",
      features: [
        "Limited to 5 brands in your category",
        "Yearly collaboration campaigns",
        "BOA Certificate Frame",
        "Dedicated Felicitation Post",
        "Top 10 listing on BOA Portal",
        "Quarterly content planning",
      ],
      accentBar: "bg-blue-500",
      recommended: false,
    },
    {
      name: "Business Package",
      subtitle: "Most Preferred Growth Tier",
      price: "₹1,20,000",
      cycle: "per year",
      views: "60,00,000 (6.0M) Views",
      viewsColor: "text-pink-600 bg-pink-50 border-pink-200",
      exclusivity: "Category Exclusivity: 03 Brands",
      exclusivityBadge: "text-pink-700 bg-pink-50 border-pink-200",
      features: [
        "Strictly limited to 3 brands",
        "Priority collaborative distribution",
        "BOA Certificate Frame & Felicitation",
        "Top 10 priority search placement",
        "Festive and seasonal offer boosts",
        "Quarterly insights & review meetings",
      ],
      accentBar: "bg-gradient-to-r from-purple-600 to-pink-600",
      recommended: true,
    },
    {
      name: "Premium Package",
      subtitle: "VIP Category Leadership",
      price: "₹1,80,000",
      cycle: "per year",
      views: "84,00,000 (8.4M) Views",
      viewsColor: "text-amber-700 bg-amber-50 border-amber-200",
      exclusivity: "Category Exclusivity: 02 Brands Only",
      exclusivityBadge: "text-amber-800 bg-amber-50 border-amber-300",
      features: [
        "Exclusive to only 2 brands in Amravati",
        "Official BOA Title Trophy award",
        "Interview Podcast / Success Story",
        "City newspaper & press coverage",
        "#1 spot on BOA Search Portal",
        "Highest algorithmic promotion priority",
      ],
      accentBar: "bg-amber-500",
      recommended: false,
    },
  ];

  // 7-Stage Workflow from PDF Page 2
  const processSteps = [
    { num: "01", title: "Business Briefing", desc: "Online or in-person discussion on goals, offers, and USP.", color: "text-purple-600 bg-purple-50 border-purple-200" },
    { num: "02", title: "Content Shoot", desc: "Professional media capture of products, store, and team.", color: "text-pink-600 bg-pink-50 border-pink-200" },
    { num: "03", title: "Creative Editing", desc: "Short-form video editing with audio, hooks, and graphics.", color: "text-indigo-600 bg-indigo-50 border-indigo-200" },
    { num: "04", title: "Owner Approval", desc: "Draft shared with you for review before public release.", color: "text-blue-600 bg-blue-50 border-blue-200" },
    { num: "05", title: "Multi-Platform Post", desc: "Simultaneous distribution across IG, FB, Shorts, and Portal.", color: "text-emerald-600 bg-emerald-50 border-emerald-200" },
    { num: "06", title: "Targeted Promotion", desc: "Active promotion until the committed view count is met.", color: "text-amber-600 bg-amber-50 border-amber-200" },
    { num: "07", title: "Insights Sharing", desc: "Clear reporting on views, engagement, and reach metrics.", color: "text-violet-600 bg-violet-50 border-violet-200" },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-purple-100 selection:text-purple-900">
      <Toaster position="top-center" reverseOrder={false} />

      {/* Main Navbar */}
      <Navbar />

      {/* ============================================================== */}
      {/* 1. HERO SECTION WITH SIGNATURE ABOUT-US ANIMATED BG EFFECTS */}
      {/* ============================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#faf5ff] to-[#fff1f2] pt-24 pb-14 md:pt-32 md:pb-20 border-b border-purple-100/60">
        {/* --- Signature Animated Background Atmosphere --- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000" />

          {/* Floating GIF Watermarks from About Us */}
          <div className="absolute top-10 right-4 md:right-10 opacity-10 animate-float-slow pointer-events-none">
            <div className="w-60 h-60 md:w-96 md:h-96 relative">
              <Image src="/bestofamravati.gif" alt="BOA Animation" fill className="object-contain" priority />
            </div>
          </div>
          <div className="absolute bottom-10 left-4 md:left-10 opacity-10 animate-float-slow animation-delay-1000 pointer-events-none">
            <div className="w-60 h-60 md:w-96 md:h-96 relative">
              <Image src="/bestofamravati.gif" alt="BOA Animation" fill className="object-contain" priority />
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          {/* Corporate Meta Pill */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-purple-100 text-[11px] sm:text-xs text-slate-500 animate-fade-up">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 animate-ping" />
              <span className="font-semibold text-slate-800">BIZONANCE INDIA PVT. LTD.</span>
              <span>•</span>
              <span className="font-mono text-purple-700">CIN: U74999MH2017PTC301018</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-pink-500" /> Ravi Kiran Colony, Behind DPS, Amravati
              </span>
              <span>•</span>
              <a href="tel:7666266137" className="text-purple-600 font-bold hover:text-pink-600 transition-colors flex items-center gap-1">
                <FaPhoneAlt className="text-[10px]" /> +91 7666266137
              </a>
            </div>
          </div>

          {/* Hero Content */}
          <div className="py-8 md:py-12 flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Logo with Soft Glow */}
            <div className="relative group animate-fade-up flex-shrink-0">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-white shadow-xl bg-white p-1">
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <Image src="/boalogo.svg" alt="Best of Amravati" fill className="object-cover transform group-hover:scale-105 transition-transform duration-500" priority />
                </div>
              </div>
            </div>

            {/* Title & Tagline with Theme Colors */}
            <div className="flex-1 text-center md:text-left animate-fade-up animation-delay-200">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-purple-700 text-xs font-semibold mb-3 border border-purple-200 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-pulse" />
                <span className="bg-gradient-to-r from-purple-700 to-pink-600 bg-clip-text text-transparent">
                  Business PR & Advertisement Proposal
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-slate-900">
                Best of{" "}
                <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
                  Amravati
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-700 font-medium mt-1.5">
                Where <span className="text-purple-600 font-bold">Excellence</span> Meets{" "}
                <span className="text-pink-600 font-bold">Recognition</span> 🏆 •{" "}
                <span className="text-indigo-600 font-semibold">Local Business Growth Initiative</span>
              </p>

              {/* Ready to Discover / Explore / Celebrate Pillars */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-3">
                <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-purple-700 border border-purple-200 text-xs font-semibold shadow-sm">
                  Ready To <span className="text-purple-900 font-bold">Discover</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-pink-700 border border-pink-200 text-xs font-semibold shadow-sm">
                  Ready To <span className="text-pink-900 font-bold">Explore</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-amber-800 border border-amber-200 text-xs font-semibold shadow-sm">
                  Ready To <span className="text-amber-950 font-bold">Celebrate</span>
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mt-3 leading-relaxed">
                A city-focused digital platform dedicated to promoting verified local businesses, services, and entrepreneurs through high-impact creative reel ads and strategic distribution.
              </p>

              {/* Navigation Anchor Links */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-5">
                {[
                  { name: "Deliverables", href: "#deliverables" },
                  { name: "Packages & Pricing", href: "#pricing" },
                  { name: "Process", href: "#process" },
                  { name: "Additional Services", href: "#services" },
                  { name: "Book Slot", href: "#booking" },
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white/90 hover:bg-purple-50 hover:text-purple-700 text-slate-700 border border-purple-100 shadow-sm transition-all"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Key Metric Highlights with Floating Glass Effect */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 border-t border-purple-100 animate-fade-up animation-delay-400">
            {[
              { val: "3L – 84L+", label: "Guaranteed Views", sub: "Contractual commitment", color: "text-purple-600" },
              { val: "15–30s", label: "Creative Reel Ads", sub: "Hook-focused format", color: "text-pink-600" },
              { val: "4 Channels", label: "Cross-Platform", sub: "IG, FB, Shorts, Portal", color: "text-indigo-600" },
              { val: "Top 10", label: "Search Placement", sub: "Included with annual plan", color: "text-amber-600" },
            ].map((m, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-sm border border-purple-100 shadow-sm hover:border-purple-300 hover:shadow-md transition-all">
                <div className={`text-xl sm:text-2xl font-bold ${m.color}`}>{m.val}</div>
                <div className="text-xs font-semibold text-slate-800 mt-0.5">{m.label}</div>
                <div className="text-[11px] text-slate-500">{m.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. WHAT WE DELIVER (With About-Us Atmosphere & GIF Overlays) */}
      {/* ============================================================== */}
      <section id="deliverables" className="py-14 md:py-20 bg-white relative overflow-hidden scroll-mt-16 border-b border-purple-100/60">
        {/* Animated Background Atmosphere */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-60 h-60 md:w-80 md:h-80 bg-purple-200/40 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-60 h-60 md:w-96 md:h-96 bg-pink-200/40 rounded-full blur-3xl animate-pulse animation-delay-2000" />
          <div className="absolute top-0 right-0 md:-right-10 opacity-10 animate-float-slow">
            <div className="w-[20rem] h-[20rem] md:w-[32rem] md:h-[32rem] relative">
              <Image src="/bestofamravati.gif" alt="Background Animation" fill className="object-contain" />
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="mb-10 text-center md:text-left">
            <span className="px-3.5 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold uppercase tracking-wider border border-purple-200">
              Scope of Deliverables
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mt-2 tracking-tight">
              What We <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">Deliver</span> For Your Business
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Comprehensive creative production, verified distribution, and community recognition.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* 1. Production Card */}
            <div className="p-6 rounded-3xl border border-purple-100 bg-white/95 backdrop-blur-sm shadow-md hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-purple-500 to-indigo-500" />
              <div>
                <div className="w-11 h-11 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                  <FaVideo className="text-lg" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  1. Creative Reel Ads <span className="text-purple-600 font-semibold">(15–30s)</span>
                </h3>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Engineered to highlight your <span className="text-purple-700 font-semibold">USP, offers, store ambiance</span>, and products.
                </p>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span>Scripting & professional voice-over</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span>4K Camera or iPhone cinematic capture</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span>Business highlight post & collaboration tag</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span>Raw reel file delivered for your own use</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 2. Multi-Platform Promotion Card */}
            <div className="p-6 rounded-3xl border border-pink-100 bg-white/95 backdrop-blur-sm shadow-md hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-500 to-rose-500" />
              <div>
                <div className="w-11 h-11 rounded-2xl bg-pink-100 text-pink-700 flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                  <Share2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  2. Multi-Platform <span className="text-pink-600 font-semibold">Promotion</span>
                </h3>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Distributed across Amravati’s <span className="text-pink-700 font-semibold">most active regional digital audiences</span>.
                </p>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-pink-600 mt-0.5 flex-shrink-0" />
                    <span>Instagram (<span className="text-pink-700 font-bold">@bestofamravati</span>)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-pink-600 mt-0.5 flex-shrink-0" />
                    <span>Facebook community broadcast page</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-pink-600 mt-0.5 flex-shrink-0" />
                    <span>YouTube Shorts local video feed</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-pink-600 mt-0.5 flex-shrink-0" />
                    <span>BOA Local Business Search Portal</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 3. Awards & Recognition Card */}
            <div className="p-6 rounded-3xl border border-amber-100 bg-white/95 backdrop-blur-sm shadow-md hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 to-yellow-500" />
              <div>
                <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  3. Awards & <span className="text-amber-700 font-semibold">Recognition</span>
                </h3>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Solidifies your brand as a <span className="text-amber-800 font-semibold">top trusted choice</span> in Amravati.
                </p>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>Official BOA Certificate Frame</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>Dedicated Felicitation Post</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>BOA Title Trophy award (Premium plan)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>Interview podcast & newspaper coverage</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Why This Works (Section 4 from PDF) with Colored Accents */}
          <div className="mt-8 p-6 rounded-3xl border border-purple-100 bg-gradient-to-r from-purple-50/50 via-pink-50/40 to-white shadow-sm">
            <div className="text-xs font-bold uppercase text-purple-700 tracking-wider mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-pink-500" />
              <span>Why This Works (Key Strategic Advantages)</span>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs text-slate-700">
              <div>• <strong className="text-purple-700">Viral Short-form:</strong> Reels deliver the highest regional attention and retention.</div>
              <div>• <strong className="text-pink-700">Verified Platform:</strong> Local buyers trust curated, verified business features.</div>
              <div>• <strong className="text-indigo-700">City Prestige:</strong> Positions your brand as an established leader in Amravati.</div>
              <div>• <strong className="text-emerald-700">Real Footfall:</strong> Cost-effective visibility driving actual walk-ins & orders.</div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. PRICING & PACKAGES (Signature BusinessProposal Section Theme) */}
      {/* ============================================================== */}
      <section id="pricing" className="py-16 md:py-24 bg-gradient-to-br from-purple-950 via-purple-900 to-indigo-950 text-white relative overflow-hidden scroll-mt-16">
        {/* Proposal Background Glow & Blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-overlay filter blur-3xl opacity-35 animate-pulse" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-overlay filter blur-3xl opacity-35 animate-pulse" />
          
          <div className="absolute top-0 right-0 md:-right-20 opacity-20 animate-float-slow mix-blend-overlay">
            <div className="w-[30rem] h-[30rem] md:w-[40rem] md:h-[40rem] relative">
              <Image src="/bestofamravati.gif" alt="Background Animation" fill className="object-contain" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 md:-left-20 opacity-20 animate-float-slow animation-delay-1000 mix-blend-overlay">
            <div className="w-[30rem] h-[30rem] md:w-[40rem] md:h-[40rem] relative">
              <Image src="/bestofamravati.gif" alt="Background Animation" fill className="object-contain" />
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-purple-200 mb-2">
                Transparent Investment
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Committed <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-200">Reach & Pricing</span> Structure
              </h2>
              <p className="text-xs sm:text-sm text-purple-200 mt-1">
                Transparent options from single campaigns to annual exclusivity contracts.
              </p>
            </div>

            {/* Shoot Type Switcher */}
            <div className="flex items-center gap-1 p-1 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-xs">
              <button
                onClick={() => setShootType("iphone")}
                className={`px-3.5 py-2 rounded-xl font-bold transition-all ${
                  shootType === "iphone"
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md"
                    : "text-purple-200 hover:text-white"
                }`}
              >
                iPhone Shoot (₹10,000)
              </button>
              <button
                onClick={() => setShootType("camera")}
                className={`px-3.5 py-2 rounded-xl font-bold transition-all ${
                  shootType === "camera"
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md"
                    : "text-purple-200 hover:text-white"
                }`}
              >
                Pro Camera (₹15,000)
              </button>
            </div>
          </div>

          {/* Pricing Grid (White Glass Cards on Gradient Background) */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {pricingTiers.map((tier, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-6 flex flex-col justify-between transition-all bg-white text-slate-800 shadow-2xl relative overflow-hidden ${
                  tier.recommended
                    ? "ring-4 ring-pink-500/70 scale-[1.02]"
                    : "hover:scale-[1.01]"
                }`}
              >
                {/* Accent top bar */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 ${tier.accentBar}`} />

                {tier.recommended && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-md">
                    Recommended Choice
                  </span>
                )}

                <div>
                  <div className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-bold mb-2.5 ${tier.exclusivityBadge}`}>
                    {tier.exclusivity}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">{tier.name}</h3>
                  <div className="text-[11px] text-slate-500 mb-3">{tier.subtitle}</div>

                  {/* Price */}
                  <div className="pb-3 border-b border-slate-100">
                    <span className={`text-3xl font-extrabold tracking-tight ${tier.recommended ? "bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent" : "text-slate-900"}`}>
                      {tier.price}
                    </span>
                    <span className="text-xs text-slate-400 ml-1 font-medium">/{tier.cycle}</span>
                  </div>

                  {/* Guaranteed Views Badge */}
                  <div className={`my-3.5 px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 ${tier.viewsColor}`}>
                    <Eye className="w-4 h-4 flex-shrink-0" />
                    <span>Commitment: <strong>{tier.views}</strong></span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 text-xs text-slate-700 my-4">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-purple-600 mt-0.5 flex-shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#booking"
                  onClick={() => {
                    setSelectedPlan(tier.name);
                    setFormData((prev) => ({
                      ...prev,
                      selectedPackage: `${tier.name} (${tier.price})`,
                    }));
                  }}
                  className={`w-full py-3 rounded-2xl text-xs font-bold text-center transition-all block mt-2 shadow-sm ${
                    tier.recommended
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-95 shadow-md shadow-pink-500/30"
                      : "bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200"
                  }`}
                >
                  Select {tier.name}
                </a>
              </div>
            ))}
          </div>

          {/* Complimentary Listing Note */}
          <div className="mt-8 p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-xs text-purple-100 flex items-center justify-between flex-wrap gap-2 shadow-lg">
            <span>
              <strong className="text-yellow-300">Bonus on All Annual Packages:</strong> Includes a{" "}
              <span className="text-white font-bold underline">complimentary business listing on the BOA Portal</span>, featuring Top 10 search placement.
            </span>
            <span className="text-[11px] text-white font-bold bg-white/20 px-3 py-1 rounded-full border border-white/30">
              Category Exclusivity
            </span>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. 7-STAGE PROCESS (With Animated Background Atmosphere) */}
      {/* ============================================================== */}
      <section id="process" className="py-14 md:py-20 bg-white relative overflow-hidden scroll-mt-16 border-b border-purple-100/60">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-10 w-60 h-60 bg-purple-200/40 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 left-10 w-60 h-60 bg-pink-200/40 rounded-full blur-3xl animate-pulse animation-delay-2000" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="mb-10 text-center md:text-left">
            <span className="px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider border border-indigo-200">
              Proven Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mt-2 tracking-tight">
              Our <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">7-Stage Process</span> Workflow
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Structured execution from initial concept briefing to post-campaign analytics.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3.5">
            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl border border-purple-100 bg-white shadow-sm hover:border-purple-300 hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-bold border ${step.color}`}>
                    Step {step.num}
                  </span>
                  <div className="text-xs font-bold text-slate-800 mt-2">{step.title}</div>
                  <div className="text-[11px] text-slate-500 mt-1 leading-normal">{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. ADDITIONAL SERVICES (With Subtle Gradient Atmosphere) */}
      {/* ============================================================== */}
      <section id="services" className="py-14 md:py-20 bg-gradient-to-br from-white via-purple-50/20 to-pink-50/20 relative overflow-hidden scroll-mt-16 border-b border-purple-100/60">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-72 h-72 bg-purple-200/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-200/30 rounded-full blur-3xl animate-pulse animation-delay-2000" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="mb-10 text-center md:text-left">
            <span className="px-3.5 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold uppercase tracking-wider border border-purple-200">
              Enterprise Ecosystem
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mt-2 tracking-tight">
              Additional <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">Services We Offer</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Provided by BIZONANCE INDIA PVT. LTD. across technology, advertising, and corporate compliance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* IT Services */}
            <div className="p-6 rounded-3xl border border-purple-200 bg-white/95 backdrop-blur-sm shadow-md hover:shadow-xl hover:-translate-y-1 transition-all relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-purple-600 to-indigo-600" />
              <div className="flex items-center gap-2 mb-3 text-purple-700">
                <div className="w-9 h-9 rounded-xl bg-purple-100 flex items-center justify-center">
                  <FaLaptopCode className="text-base" />
                </div>
                <h3 className="text-sm font-bold uppercase text-slate-900">IT & Web Services</h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-700">
                <li className="flex items-center gap-1.5"><span className="text-purple-600 font-bold">•</span> Dynamic Website & Landing Page Design</li>
                <li className="flex items-center gap-1.5"><span className="text-purple-600 font-bold">•</span> E-commerce & Educational Portals</li>
                <li className="flex items-center gap-1.5"><span className="text-purple-600 font-bold">•</span> Android & iOS Mobile Applications</li>
                <li className="flex items-center gap-1.5"><span className="text-purple-600 font-bold">•</span> Web Applications & SaaS Platforms</li>
                <li className="flex items-center gap-1.5"><span className="text-purple-600 font-bold">•</span> Billing Software & Inventory Systems</li>
                <li className="flex items-center gap-1.5"><span className="text-purple-600 font-bold">•</span> Custom ERP & CRM Solutions</li>
              </ul>
            </div>

            {/* Digital Media & Branding */}
            <div className="p-6 rounded-3xl border border-pink-200 bg-white/95 backdrop-blur-sm shadow-md hover:shadow-xl hover:-translate-y-1 transition-all relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-600 to-rose-600" />
              <div className="flex items-center gap-2 mb-3 text-pink-700">
                <div className="w-9 h-9 rounded-xl bg-pink-100 flex items-center justify-center">
                  <FaBullhorn className="text-base" />
                </div>
                <h3 className="text-sm font-bold uppercase text-slate-900">Digital Media & Marketing</h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-700">
                <li className="flex items-center gap-1.5"><span className="text-pink-600 font-bold">•</span> Google Business Profile & SEO Ranking</li>
                <li className="flex items-center gap-1.5"><span className="text-pink-600 font-bold">•</span> Meta (Instagram & Facebook) Ads Handling</li>
                <li className="flex items-center gap-1.5"><span className="text-pink-600 font-bold">•</span> Google Ads & Google Shopping Ads</li>
                <li className="flex items-center gap-1.5"><span className="text-pink-600 font-bold">•</span> JioHotstar & OTT Video Ads Placement</li>
                <li className="flex items-center gap-1.5"><span className="text-pink-600 font-bold">•</span> Bulk WhatsApp & Bulk SMS Solutions</li>
                <li className="flex items-center gap-1.5"><span className="text-pink-600 font-bold">•</span> Logo Design, Graphic Design & TV Commercials</li>
              </ul>
            </div>

            {/* Legal Documentation */}
            <div className="p-6 rounded-3xl border border-indigo-200 bg-white/95 backdrop-blur-sm shadow-md hover:shadow-xl hover:-translate-y-1 transition-all relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-600 to-purple-600" />
              <div className="flex items-center gap-2 mb-3 text-indigo-700">
                <div className="w-9 h-9 rounded-xl bg-indigo-100 flex items-center justify-center">
                  <FaBalanceScale className="text-base" />
                </div>
                <h3 className="text-sm font-bold uppercase text-slate-900">Legal Documentation</h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-700">
                <li className="flex items-center gap-1.5"><span className="text-indigo-600 font-bold">•</span> Company Registration (Pvt Ltd / LLP / OPC)</li>
                <li className="flex items-center gap-1.5"><span className="text-indigo-600 font-bold">•</span> Partnership Firm & Startup India Registration</li>
                <li className="flex items-center gap-1.5"><span className="text-indigo-600 font-bold">•</span> Trademark Registration & Copyright</li>
                <li className="flex items-center gap-1.5"><span className="text-indigo-600 font-bold">•</span> ISO Certification & ISI Mark Standards</li>
                <li className="flex items-center gap-1.5"><span className="text-indigo-600 font-bold">•</span> MSME Udyam & GeM Portal Registration</li>
                <li className="flex items-center gap-1.5"><span className="text-indigo-600 font-bold">•</span> IBN & EAN Product Barcode Issuance</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. BOOKING & PAYMENT SECTION (Signature Proposal Dark Theme) */}
      {/* ============================================================== */}
      <section id="booking" className="py-16 md:py-24 bg-gradient-to-br from-purple-900 via-purple-800 to-pink-700 text-white relative overflow-hidden scroll-mt-16">
        {/* Background Animated Blobs and GIFs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-400 rounded-full mix-blend-overlay filter blur-3xl opacity-35 animate-pulse" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-400 rounded-full mix-blend-overlay filter blur-3xl opacity-35 animate-pulse" />
          
          <div className="absolute top-0 right-0 md:-right-20 opacity-20 animate-float-slow mix-blend-overlay">
            <div className="w-[30rem] h-[30rem] md:w-[40rem] md:h-[40rem] relative">
              <Image src="/bestofamravati.gif" alt="Background Animation" fill className="object-contain" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 md:-left-20 opacity-20 animate-float-slow animation-delay-1000 mix-blend-overlay">
            <div className="w-[30rem] h-[30rem] md:w-[40rem] md:h-[40rem] relative">
              <Image src="/bestofamravati.gif" alt="Background Animation" fill className="object-contain" />
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="mb-10 text-center md:text-left">
            <div className="inline-block px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider text-purple-200 mb-2">
              Official MoU & Reservation
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Book Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-200">Category Slot</span>
            </h2>
            <p className="text-xs sm:text-sm text-purple-200 mt-1">
              Lock in your category exclusivity and reserve your creative reel production schedule.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Form (7 Cols) */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white text-slate-800 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Business Name *</label>
                    <input
                      type="text"
                      name="businessName"
                      required
                      placeholder="e.g. Royal Sweets"
                      value={formData.businessName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Owner / Authorised Person *</label>
                    <input
                      type="text"
                      name="ownerName"
                      required
                      placeholder="e.g. Amit Patil"
                      value={formData.ownerName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Contact Number (WhatsApp) *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Business Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="contact@business.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Category *</label>
                    <select
                      name="category"
                      required
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 outline-none focus:border-purple-600 font-medium"
                    >
                      <option value="">Select Category</option>
                      <option value="Food & Beverages">Food & Beverages</option>
                      <option value="Fashion & Lifestyle">Fashion & Lifestyle</option>
                      <option value="Health & Wellness">Health & Wellness</option>
                      <option value="Education & Skills">Education & Skills</option>
                      <option value="Home & Decor">Home & Decor</option>
                      <option value="Services & Tech">Services & Tech</option>
                      <option value="Events & Media">Events & Media</option>
                      <option value="Automobiles">Automobiles</option>
                      <option value="Other">Other Category</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Package Selected *</label>
                    <select
                      name="selectedPackage"
                      required
                      value={formData.selectedPackage}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 outline-none focus:border-purple-600 font-medium"
                    >
                      <option value="Starting Package - iPhone (₹10,000)">Starting Package - iPhone (₹10,000)</option>
                      <option value="Starting Package - Camera (₹15,000)">Starting Package - Camera (₹15,000)</option>
                      <option value="Basic Package (₹60,000/yr)">Basic Package (₹60,000/yr)</option>
                      <option value="Business Package (₹1,20,000/yr)">Business Package (₹1,20,000/yr)</option>
                      <option value="Premium Package (₹1,80,000/yr)">Premium Package (₹1,80,000/yr)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="terms"
                    name="agreedToTerms"
                    required
                    checked={formData.agreedToTerms}
                    onChange={handleInputChange}
                    className="mt-0.5 text-purple-600 rounded border-slate-300 focus:ring-purple-500"
                  />
                  <label htmlFor="terms" className="text-[11px] text-slate-600 leading-normal">
                    I agree to the MoU terms (1-year validity, category exclusivity, and quarterly advance payment terms) and request slot allocation.
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white text-xs font-bold hover:opacity-95 transition-all shadow-lg shadow-purple-900/30 mt-3 flex items-center justify-center gap-2"
                >
                  <FaRocket />
                  <span>{isSubmitting ? "Submitting..." : "Submit Booking Request & Reserve Slot"}</span>
                </button>
              </form>
            </div>

            {/* Right: Payment Details & General MoU Terms (5 Cols - PDF Pages 3 & 4) */}
            <div className="lg:col-span-5 space-y-4">
              {/* Payment Card with Colors */}
              <div className="p-6 rounded-3xl bg-white text-slate-800 shadow-2xl">
                <div className="text-xs font-bold uppercase text-purple-700 mb-2 flex items-center gap-1.5">
                  <FaQrcode className="text-pink-600" />
                  <span>Official Payment Details</span>
                </div>
                <p className="text-[11px] text-slate-500 mb-3">
                  Work begins upon receipt of advance payment. An official GST tax receipt is issued for every transaction.
                </p>

                {/* UPI ID with Color Highlight */}
                <div className="p-3.5 rounded-2xl bg-purple-50 border border-purple-200 mb-4">
                  <div className="text-[10px] text-purple-600 font-bold uppercase">Official UPI ID</div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="font-mono text-xs font-bold text-purple-900 break-all">
                      bizonanceindiapvtltd@sbi
                    </span>
                    <button
                      onClick={() => copyUpi("bizonanceindiapvtltd@sbi")}
                      className="px-2.5 py-1 rounded-xl bg-white border border-purple-200 text-[11px] font-bold text-purple-700 hover:bg-purple-100 flex items-center gap-1 shadow-sm"
                    >
                      {copiedUpi ? <FaCheck className="text-green-600 text-xs" /> : <FaCopy className="text-xs" />}
                      <span>{copiedUpi ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                </div>

                {/* Bank Details */}
                <div className="text-xs space-y-2 text-slate-700 border-t border-slate-100 pt-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Account Name:</span>
                    <span className="font-bold text-purple-900">BIZONANCE INDIA PRIVATE LIMITED</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Account No:</span>
                    <span className="font-mono font-bold text-slate-900">42310801870</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">IFSC Code:</span>
                    <span className="font-mono font-bold text-pink-600">SBIN0017754</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Bank:</span>
                    <span className="font-semibold text-slate-800">State Bank of India (SBI)</span>
                  </div>
                </div>
              </div>

              {/* General Terms Highlights (PDF Page 4) */}
              <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 text-[11px] text-purple-100 space-y-1.5 shadow-xl">
                <div className="font-bold text-white text-xs mb-1">General Agreement Terms (MoU):</div>
                <p>• <strong className="text-white">Validity:</strong> Agreement valid for 1 year from commencement date.</p>
                <p>• <strong className="text-white">Payment Terms:</strong> Payments are processed on a quarterly advance basis.</p>
                <p>• <strong className="text-white">Exclusivity:</strong> Category spots are strictly limited as per package tier.</p>
                <p>• <strong className="text-white">Jurisdiction:</strong> Managed under jurisdiction of courts at Amravati, Maharashtra.</p>
              </div>

              {/* Direct Contact */}
              <div className="text-xs text-purple-200 pt-1 flex items-center justify-between flex-wrap gap-2 px-1">
                <span>
                  Support:{" "}
                  <a href="tel:7666266137" className="text-white font-bold hover:underline">
                    +91 7666266137
                  </a>
                </span>
                <span>
                  Email:{" "}
                  <a href="mailto:bestofamravati@gmail.com" className="text-white font-bold hover:underline">
                    bestofamravati@gmail.com
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Floating Chatbot */}
      <FloatingChatButton onClick={() => setIsChatOpen(true)} />
      <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

      {/* Global Animation Styles from About Us */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-15px) rotate(3deg); }
          66% { transform: translateY(10px) rotate(-3deg); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 15s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
        .animate-fade-up { animation: fade-up 0.8s ease-out forwards; opacity: 0; }
        .bg-animate { background-size: 200% auto; animation: gradient 3s linear infinite; }
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-600 { animation-delay: 0.6s; }
        .animation-delay-800 { animation-delay: 0.8s; }
        .animation-delay-1000 { animation-delay: 1s; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </div>
  );
}

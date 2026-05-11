"use client";

import { useState, useEffect } from "react";
import {
  Upload,
  Sparkles,
  Languages,
  FileText,
  MessageSquare,
  Layers,
  CheckCircle2,
  ChevronRight,
  Menu,
  X,
  Clapperboard,
  Zap,
  Download,
  Star,
  Play,
} from "lucide-react";

// ============================================================
// NAVBAR
// ============================================================
function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-surface/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-xl font-semibold text-primary">
          <Clapperboard className="w-5 h-5 text-secondary" />
          Subtitle<span className="text-secondary">Gen</span>
          <span className="w-1.5 h-1.5 rounded-full bg-secondary inline-block mb-[2px]" />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
          <a href="#formats" className="hover:text-primary transition-colors">Supported Formats</a>
          <a
            href="#cta"
            className="bg-secondary text-white px-5 py-2 rounded-md hover:bg-secondary/90 transition-colors text-sm font-medium"
          >
            Try Free
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-primary"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-b border-border px-6 py-4 flex flex-col gap-4 text-sm font-medium text-muted">
          <a href="#features" className="hover:text-primary transition-colors" onClick={() => setMobileOpen(false)}>Features</a>
          <a href="#pricing" className="hover:text-primary transition-colors" onClick={() => setMobileOpen(false)}>Pricing</a>
          <a href="#formats" className="hover:text-primary transition-colors" onClick={() => setMobileOpen(false)}>Supported Formats</a>
          <a
            href="#cta"
            className="bg-secondary text-white px-5 py-2 rounded-md text-center hover:bg-secondary/90 transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Try Free
          </a>
        </div>
      )}
    </nav>
  );
}

// ============================================================
// HERO
// ============================================================
function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
          <Sparkles className="w-3 h-3" />
          AI-Powered Subtitle Sync
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-primary leading-tight mb-6">
          Subtitles that match<br />
          <span className="text-secondary">your vibe.</span>
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto mb-10">
          Upload any video and get frame-accurate SRT/VTT subtitles with style presets
          that fit every platform. From upload to post in under 5 minutes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#cta"
            className="bg-secondary text-white px-8 py-3.5 rounded-md font-semibold hover:bg-secondary/90 transition-colors flex items-center justify-center gap-2"
          >
            Start Creating Free
            <ChevronRight className="w-4 h-4" />
          </a>
          <a
            href="#how-it-works"
            className="border border-primary text-primary px-8 py-3.5 rounded-md font-semibold hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4" />
            See How It Works
          </a>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SUBTITLE PREVIEW (MOCK INTERACTIVE)
// ============================================================
const SAMPLE_SUBTITLES = [
  { time: "00:00:12 → 00:00:16", text: "Welcome back to another video!", style: "netflix" },
  { time: "00:00:18 → 00:00:22", text: "Today we're building something amazing", style: "youtube" },
  { time: "00:00:24 → 00:00:29", text: "Let's get started — grab your coffee", style: "tiktok" },
];

const STYLE_BADGES: Record<string, { label: string; className: string }> = {
  netflix: { label: "NETFLIX", className: "bg-red-100 text-red-600" },
  youtube: { label: "YOUTUBE", className: "bg-red-100 text-red-700" },
  tiktok: { label: "TIKTOK", className: "bg-pink-100 text-pink-600" },
};

function SubtitlePreview() {
  const [phase, setPhase] = useState<"idle" | "uploading" | "done">("idle");

  const handleUpload = () => {
    if (phase !== "idle") return;
    setPhase("uploading");
    setTimeout(() => setPhase("done"), 2200);
  };

  return (
    <section className="py-20 px-6" id="preview">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Subtitles, done right.
          </h2>
          <p className="text-muted">
            Watch the magic happen — upload, sync, and preview in seconds.
          </p>
        </div>

        <div className="bg-surface border border-border rounded-xl p-8 md:p-12">
          {/* Upload Zone */}
          {phase === "idle" && (
            <div className="flex flex-col items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center">
                <Upload className="w-7 h-7 text-secondary" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-primary mb-1">Drop your video here</p>
                <p className="text-sm text-muted mb-4">MP4, MOV, AVI, WebM — all good</p>
                <button
                  onClick={handleUpload}
                  className="bg-secondary text-white px-6 py-2.5 rounded-md font-medium hover:bg-secondary/90 transition-colors"
                >
                  Upload Video
                </button>
              </div>
            </div>
          )}

          {/* Progress */}
          {phase === "uploading" && (
            <div className="flex flex-col items-center gap-6">
              <div className="w-full max-w-sm h-2 bg-border rounded-full overflow-hidden">
                <div className="h-full bg-secondary rounded-full animate-progress" />
              </div>
              <p className="text-sm text-muted animate-pulse-slow">
                Analyzing video & syncing subtitles...
              </p>
            </div>
          )}

          {/* Preview */}
          {phase === "done" && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-success flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Subtitles ready!
                </span>
                <button
                  onClick={() => setPhase("idle")}
                  className="text-xs text-muted hover:text-primary transition-colors"
                >
                  Try again
                </button>
              </div>
              <div className="flex flex-col gap-3">
                {SAMPLE_SUBTITLES.map((sub, i) => {
                  const badge = STYLE_BADGES[sub.style];
                  return (
                    <div
                      key={i}
                      className="flex flex-col sm:flex-row sm:items-center gap-2 bg-background border border-border rounded-lg p-4"
                    >
                      <span className="text-xs font-mono text-muted whitespace-nowrap">{sub.time}</span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${badge.className}`}>
                        {badge.label}
                      </span>
                      <span className="text-primary font-medium">{sub.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FEATURES GRID
// ============================================================
const FEATURES = [
  {
    icon: Zap,
    title: "Frame-Accurate Sync",
    desc: "AI timestamps every word with millisecond precision. Your subtitles hit exactly when they should.",
  },
  {
    icon: Sparkles,
    title: "Style Presets",
    desc: "Netflix. YouTube. TikTok. Pick a preset and your subtitles look native to wherever you're posting.",
  },
  {
    icon: Languages,
    title: "Auto Translation",
    desc: "Translate subtitles to 20+ languages in one click. Go global without re-editing.",
  },
  {
    icon: FileText,
    title: "SRT / VTT / ASS Export",
    desc: "Every major subtitle format supported. Download and drop straight into your editor or platform.",
  },
  {
    icon: MessageSquare,
    title: "Social Caption Generator",
    desc: "One-click text captions optimized for Instagram, Twitter, and Threads. Engagement boost, no effort.",
  },
  {
    icon: Layers,
    title: "Batch Subtitling",
    desc: "Process up to 10 videos at once. Subtitle smarter, not harder.",
  },
];

function Features() {
  return (
    <section className="py-20 px-6 bg-surface" id="features">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Everything you need.
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            Built for creators who care about quality but don't have time to hand-sync every caption.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="bg-background border border-border rounded-xl p-6 hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-secondary" />
              </div>
              <h3 className="font-semibold text-primary mb-2">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// HOW IT WORKS
// ============================================================
const STEPS = [
  {
    num: "01",
    title: "Upload Video",
    desc: "Drag and drop or click — MP4, MOV, AVI, WebM all supported. No account needed to start.",
  },
  {
    num: "02",
    title: "AI Syncs Subtitles",
    desc: "Our model transcribes speech and timestamps every word, then applies your chosen style preset.",
  },
  {
    num: "03",
    title: "Download & Post",
    desc: "Export as SRT, VTT, or ASS. Grab social captions. Publish directly to your platform.",
  },
];

function HowItWorks() {
  return (
    <section className="py-20 px-6" id="how-it-works">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Three steps. Five minutes.
          </h2>
          <p className="text-muted">
            No accounts, no credit card, no friction. Just subtitles.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STEPS.map((s, i) => (
            <div key={s.num} className="relative">
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-6 left-full w-full h-px bg-border -translate-x-1/2" />
              )}
              <div className="flex flex-col items-start">
                <span className="text-5xl font-bold text-secondary/20 mb-4">{s.num}</span>
                <h3 className="font-semibold text-primary text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// STATS BAR
// ============================================================
const STATS = [
  { value: "500K+", label: "Videos Processed" },
  { value: "2M+", label: "Hours of Content" },
  { value: "50+", label: "Languages" },
  { value: "4.9/5", label: "Average Rating" },
];

function StatsBar() {
  return (
    <section className="py-16 px-6 bg-primary">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS.map((s) => (
          <div key={s.label}>
            <p className="text-3xl md:text-4xl font-bold text-white mb-1">{s.value}</p>
            <p className="text-sm text-white/60">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// TESTIMONIALS
// ============================================================
const TESTIMONIALS = [
  {
    quote:
      "Watch time up 40% since adding subtitles. SubtitleGen made it so easy I almost feel silly for manually doing it before.",
    name: "Maya Chen",
    handle: "@mayacreates",
    platform: "YouTuber · 85K subscribers",
    initials: "MC",
    color: "bg-violet-100 text-violet-700",
  },
  {
    quote:
      "Cut my editing time from 3 hours to 15 minutes. I was skeptical but the frame accuracy is genuinely impressive.",
    name: "Jake Rivera",
    handle: "@jakerivera",
    platform: "TikTok Creator · 200K followers",
    initials: "JR",
    color: "bg-blue-100 text-blue-700",
  },
  {
    quote:
      "The Netflix preset is genuinely gorgeous. I subtitle my short films with it and the quality speaks for itself.",
    name: "Sofia Park",
    handle: "@sofiapark",
    platform: "Filmmaker",
    initials: "SP",
    color: "bg-pink-100 text-pink-700",
  },
];

function Testimonials() {
  return (
    <section className="py-20 px-6 bg-surface" id="testimonials">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Creators love it.
          </h2>
          <p className="text-muted">
            Real results from real creators. No sponsored fluff.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-background border border-border rounded-xl p-6 flex flex-col gap-4"
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-primary leading-relaxed text-sm italic">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${t.color}`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-primary text-sm">{t.name}</p>
                  <p className="text-xs text-muted">{t.platform}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// PRICING
// ============================================================
const PLANS = [
  {
    name: "Starter",
    price: "$0",
    period: "/mo",
    desc: "Perfect for trying things out.",
    features: [
      "3 videos per month",
      "Basic style presets",
      "SRT export only",
      "Up to 10 min per video",
    ],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Growth",
    price: "$15",
    period: "/mo",
    desc: "For creators serious about subtitles.",
    features: [
      "20 videos per month",
      "All style presets (Netflix, YouTube, TikTok)",
      "Auto translation to 20+ languages",
      "SRT, VTT, ASS export",
      "Social caption generator",
      "Up to 60 min per video",
    ],
    cta: "Start Free Trial",
    featured: true,
  },
  {
    name: "Pro",
    price: "$35",
    period: "/mo",
    desc: "Unlimited. For power users and teams.",
    features: [
      "Unlimited videos",
      "Everything in Growth",
      "Batch subtitling (up to 10 at once)",
      "API access",
      "Priority processing",
      "Dedicated support",
    ],
    cta: "Go Pro",
    featured: false,
  },
];

function Pricing() {
  return (
    <section className="py-20 px-6" id="pricing">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Simple, honest pricing.
          </h2>
          <p className="text-muted">
            No hidden fees. No surprise charges. Cancel anytime.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`bg-surface border rounded-xl p-8 flex flex-col gap-6 ${
                p.featured
                  ? "border-secondary border-2 relative"
                  : "border-border"
              }`}
            >
              {p.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-secondary text-white text-xs font-bold px-4 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}
              <div>
                <h3 className="font-semibold text-primary text-lg mb-1">{p.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold text-primary">{p.price}</span>
                  <span className="text-muted text-sm">{p.period}</span>
                </div>
                <p className="text-sm text-muted">{p.desc}</p>
              </div>
              <ul className="flex flex-col gap-2.5 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-primary">
                    <CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-2.5 rounded-md font-semibold transition-colors text-sm ${
                  p.featured
                    ? "bg-secondary text-white hover:bg-secondary/90"
                    : "bg-primary text-white hover:bg-primary/90"
                }`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SUPPORTED FORMATS
// ============================================================
const VIDEO_FORMATS = ["MP4", "MOV", "AVI", "WebM", "MKV", "FLV"];
const SUBTITLE_FORMATS = ["SRT", "VTT", "ASS", "SBV", "SUB"];
const LANGUAGES = ["English", "Spanish", "French", "German", "Portuguese", "Italian", "Japanese", "Korean", "Chinese", "Arabic", "Hindi", "Russian", "Dutch", "Polish", "Swedish", "Turkish", "Vietnamese", "Thai", "Indonesian", "Hebrew"];

function SupportedFormats() {
  return (
    <section className="py-20 px-6 bg-surface" id="formats">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Plays well with everything.
          </h2>
          <p className="text-muted">
            All the formats you already use. No conversion required.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-background border border-border rounded-xl p-6">
            <h3 className="font-semibold text-primary mb-4">Video Formats</h3>
            <div className="flex flex-wrap gap-2">
              {VIDEO_FORMATS.map((f) => (
                <span key={f} className="bg-secondary/10 text-secondary text-xs font-semibold px-3 py-1 rounded-md">
                  {f}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-background border border-border rounded-xl p-6">
            <h3 className="font-semibold text-primary mb-4">Subtitle Formats</h3>
            <div className="flex flex-wrap gap-2">
              {SUBTITLE_FORMATS.map((f) => (
                <span key={f} className="bg-success/10 text-success text-xs font-semibold px-3 py-1 rounded-md">
                  {f}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-background border border-border rounded-xl p-6">
            <h3 className="font-semibold text-primary mb-4">Translation Languages</h3>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.slice(0, 12).map((l) => (
                <span key={l} className="bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-md">
                  {l}
                </span>
              ))}
              <span className="text-muted text-xs px-3 py-1">+8 more</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// CTA
// ============================================================
function CTASection() {
  return (
    <section className="py-20 px-6" id="cta">
      <div className="max-w-3xl mx-auto text-center">
        <div className="bg-secondary rounded-2xl p-12 md:p-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to subtitle smarter?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Join 50,000+ creators who stopped hand-syncing and started shipping faster.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-white text-secondary px-8 py-3.5 rounded-md font-semibold hover:bg-white/90 transition-colors"
          >
            Get Started Free
            <ChevronRight className="w-4 h-4" />
          </a>
          <p className="text-white/50 text-sm mt-4">No credit card required</p>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-primary font-semibold">
          <Clapperboard className="w-4 h-4 text-secondary" />
          Subtitle<span className="text-secondary">Gen</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted">
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms</a>
          <a href="#" className="hover:text-primary transition-colors">Contact</a>
        </div>
        <p className="text-sm text-muted">
          &copy; 2026 SubtitleGen. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// ============================================================
// PAGE
// ============================================================
export default function Page() {
  return (
    <main>
      <NavBar />
      <Hero />
      <SubtitlePreview />
      <Features />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <SupportedFormats />
      <Pricing />
      <CTASection />
      <Footer />
    </main>
  );
}

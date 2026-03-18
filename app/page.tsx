'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import {
  Bot, Car, ShoppingBag, Zap, TrendingUp,
  Settings, Users,
  Globe, Mic, Image as ImageIcon, Search,
  Shield, History, Layers
} from 'lucide-react';

const GradientText = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span className={`bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-orange-500 ${className}`}>
    {children}
  </span>
);

const Section = ({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section
    id={id}
    className="h-dvh flex flex-col snap-start snap-always bg-gray-100/80"
  >
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col justify-center flex-1 px-6 md:px-12 lg:px-24 w-full ${className}`}
    >
      {children}
    </motion.div>
  </section>
);

const ShowcaseSection = ({ title, imageSrc, wide = false }: { title: string; imageSrc: string; wide?: boolean }) => (
  <Section className="items-center text-center">
    <h3 className="text-2xl md:text-4xl font-display font-bold text-zinc-900 mb-12">
      {title}
    </h3>
    <div className={`rounded-2xl overflow-hidden ${wide ? 'max-w-[95vw]' : 'max-w-4xl'}`}>
      <img
        src={imageSrc}
        alt={title}
        className="h-auto max-h-[80dvh] object-contain"
      />
    </div>
  </Section>
);

const Placeholder = ({ title, subtitle, className = "", aspect = "aspect-video" }: { title: string; subtitle?: string; className?: string; aspect?: string }) => (
  <div className={`flex flex-col items-center justify-center bg-zinc-100 border border-zinc-200 rounded-3xl overflow-hidden relative group ${aspect} ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    <div className="z-10 text-center px-6 flex flex-col items-center gap-3">
      <ImageIcon className="w-8 h-8 text-zinc-400 mb-2 group-hover:text-pink-400 transition-colors duration-500" />
      <span className="text-zinc-700 font-display font-semibold text-lg md:text-xl block">{title}</span>
      {subtitle && <span className="text-zinc-400 font-mono text-xs tracking-wider uppercase">{subtitle}</span>}
    </div>
  </div>
);

function ProgressBar({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const { scrollYProgress } = useScroll({ container: containerRef });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 to-orange-500 origin-left z-50"
      style={{ scaleX }}
    />
  );
}

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scrollRef}
      className="h-dvh overflow-y-scroll snap-y snap-mandatory bg-white text-zinc-900 font-sans selection:bg-pink-500/20"
    >
      <ProgressBar containerRef={scrollRef} />

      {/* ── Hero ── */}
      <Section className="items-center text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <img
            src="/assets/kruti-logo.png"
            alt="Kruti AI"
            className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem]"
          />
        </motion.div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-6 text-zinc-900">
          Kruti <GradientText>AI</GradientText>
        </h1>
        <p className="text-xl md:text-2xl text-zinc-500 max-w-3xl mb-10 font-light leading-relaxed">
          Agentic Chat Assistant Platform leveraging the OLA ecosystem to create native, culturally-grounded AI experiences for India.
        </p>
        <div className="w-full max-w-5xl rounded-2xl overflow-hidden border border-zinc-200">
          <video
            src="/assets/intro video.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-auto max-h-[45dvh] object-cover"
          />
        </div>
      </Section>

      {/* ── Backstory ── */}
      <Section>
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">The <GradientText>Backstory</GradientText></h2>
        <p className="text-zinc-500 text-lg md:text-xl mb-16 max-w-3xl leading-relaxed">
          Following a massive 4-5 month revamp of the OLA consumer experience, we saw the AI wave emerging globally. We set out to become the first player in India to build Indic LLMs that solve niche problems for the Indian audience while staying culturally grounded.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Car, title: "Ola Cabs", desc: "Redefining cab booking experience" },
            { icon: ShoppingBag, title: "Ola Foods", desc: "ONDC platform for food delivery" },
            { icon: Globe, title: "Ola Outstation", desc: "Seamless intercity travel" },
            { icon: Layers, title: "Ola Parcel", desc: "Efficient logistics & delivery" }
          ].map((item, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white border border-zinc-200 hover:border-pink-300 transition-all duration-300 hover:-translate-y-1 group">
              <item.icon className="w-10 h-10 text-orange-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-3 text-zinc-900">{item.title}</h3>
              <p className="text-zinc-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── The Next Step ── */}
      <Section className="items-center text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-10">The <GradientText>Next Step</GradientText></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            "Add AI functionalities to existing OLA products",
            "Create our own shopping AI assistants using MCP",
            "Launch a dedicated AI chat assistant platform"
          ].map((text, i) => (
            <div key={i} className="p-7 rounded-3xl bg-white border border-zinc-200 flex flex-col items-center gap-4 hover:border-pink-300 transition-colors">
              <div className="bg-gradient-to-br from-pink-500 to-orange-500 rounded-full p-2">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-lg text-zinc-600 leading-relaxed">{text}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Business Model ── */}
      <Section className="items-center text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-10"><GradientText>Business</GradientText> Model</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "B2C", desc: "Standalone chat assistant app for consumers" },
            { title: "B2B", desc: "Integration with OLA Electric, Krutrim, and Cabs" },
            { title: "Enterprise", desc: "AI API developer platform" }
          ].map((item, i) => (
            <div key={i} className="p-7 rounded-3xl bg-white border border-zinc-200 flex flex-col justify-center hover:bg-zinc-50 transition-colors">
              <h3 className="text-2xl font-bold text-zinc-900 mb-2">{item.title}</h3>
              <p className="text-zinc-500 text-lg">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Strong Foundation ── */}
      <Section className="items-center text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">Strong <GradientText>Foundation</GradientText></h2>
        <p className="text-zinc-500 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl">
          Built with a vision for the Indian audience, grounded in deep research into user personas, competition, and cultural nuances.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 max-w-2xl">
          {[
            { icon: Search, label: "AI Search" },
            { icon: Mic, label: "Voice Mode" },
            { icon: Globe, label: "Multilingual" },
            { icon: ImageIcon, label: "Image Gen" },
            { icon: Layers, label: "Deep Research" }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-zinc-200 hover:border-pink-300 transition-colors">
              <item.icon className="w-6 h-6 text-pink-500" />
              <span className="text-zinc-700 font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ── 22.7M Prompts ── */}
      <Section className="items-center text-center">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-orange-500/10 blur-3xl rounded-full" />
          <div className="relative p-16 md:p-24 rounded-[3rem] bg-white border border-zinc-200 text-center">
            <TrendingUp className="w-16 h-16 text-orange-500 mx-auto mb-8" />
            <div className="text-7xl md:text-8xl lg:text-9xl font-display font-bold text-zinc-900 mb-4 tracking-tighter">22.7M</div>
            <div className="text-2xl text-zinc-600 font-medium uppercase tracking-[0.2em]">Prompts</div>
            <div className="mt-6 text-zinc-400 font-medium">in the first month alone</div>
          </div>
        </div>
      </Section>

      {/* ── Core Chat Experience — FTUX Videos (2×2 grid) ── */}
      <Section className="items-center text-center">
        <div className="mb-8">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Core <GradientText>Chat Experience</GradientText></h2>
          <p className="text-zinc-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            First Time User Experience
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 w-full max-w-5xl">
          {["ftux1", "ftux2", "ftux3", "ftux4"].map((name) => (
            <div key={name} className="rounded-2xl overflow-hidden border border-zinc-200">
              <video
                src={`/assets/${name}.mp4`}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </Section>

      {/* ── Chat Home & Focus ── */}
      <ShowcaseSection
        title="Chat Home & Focus"
        imageSrc="/assets/Screen flows - Home and Focus Mode.png"
        wide
      />

      {/* ── Deep Research & Reasoning ── */}
      <ShowcaseSection
        title="Deep Research & Reasoning"
        imageSrc="/assets/Discovery.png"
        wide
      />

      {/* ── Voice Mode ── */}
      <ShowcaseSection
        title="Voice Mode"
        imageSrc="/assets/Audio Mode.png"
        wide
      />

      {/* ── Latency UX — Instant ── */}
      <ShowcaseSection
        title="Latency UX — Instant"
        imageSrc="/assets/Latency UX - Instant.png"
        wide
      />

      {/* ── Latency UX — Deep Research ── */}
      <ShowcaseSection
        title="Latency UX — Deep Research"
        imageSrc="/assets/Latency UX - Insightful.png"
        wide
      />

      {/* ── Agentic Experience — Intro ── */}
      <Section className="items-center text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Agentic <GradientText>Experience</GradientText></h2>
        <p className="text-zinc-500 text-xl leading-relaxed max-w-3xl">
          Application-based agents tailored for multiple personas—students, doctors, lawyers, skilled labor—powered by Multi-Modal AI.
        </p>
      </Section>

      {/* ── Agent Gallery ── */}
      <ShowcaseSection
        title="Agent Gallery"
        imageSrc="/assets/Agent gallery.png"
        wide
      />

      {/* ── Cab Booking Agent ── */}
      <ShowcaseSection
        title="Cab Booking Agent"
        imageSrc="/assets/cab booking.png"
        wide
      />

      {/* ── Food Delivery Agent ── */}
      <ShowcaseSection
        title="Food Delivery Agent"
        imageSrc="/assets/food agent.png"
        wide
      />

      {/* ── Bill Payment Agent ── */}
      <ShowcaseSection
        title="Bill Payment Agent"
        imageSrc="/assets/bill payment.png"
        wide
      />

      {/* ── Image Creator Agent ── */}
      <ShowcaseSection
        title="Image Creator Agent"
        imageSrc="/assets/Image generation.png"
        wide
      />

      {/* ── Operator Agent ── */}
      <ShowcaseSection
        title="Operator Agent"
        imageSrc="/assets/operator.png"
        wide
      />

      {/* ── Supporting Experience ── */}
      <Section className="items-center text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Supporting <GradientText>Experience</GradientText></h2>
        <p className="text-zinc-500 text-xl max-w-2xl leading-relaxed mb-12">
          The foundational features that make the chat experience robust, secure, and personalized.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 max-w-3xl">
          {[
            { icon: Settings, label: "Profile & Permissions" },
            { icon: History, label: "Memory & History" },
            { icon: ImageIcon, label: "Chat Multimedia" },
            { icon: Shield, label: "Rate Limiting" }
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-3xl bg-white border border-zinc-200 flex flex-col items-center text-center gap-4 hover:border-pink-300 transition-colors">
              <item.icon className="w-8 h-8 text-orange-500" />
              <span className="text-zinc-800 font-medium text-lg">{item.label}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Growth Features — Grid 1 ── */}
      <Section className="items-center text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-10"><GradientText>Growth</GradientText> Features</h2>
        <div className="grid grid-cols-3 gap-12 w-full max-w-[95vw]">
          {[
            { src: "/assets/growth-ask anything.png", alt: "Ask Anything", label: "Ask Anything" },
            { src: "/assets/growth-Conversation starters.png", alt: "Conversation Starters", label: "Conversation Starters" },
            { src: "/assets/growth-image generation.png", alt: "Image Generation", label: "Image Generation" },
          ].map((img, i) => (
            <div key={i} className="flex flex-col items-center gap-4">
              <span className="text-lg font-display font-semibold text-zinc-700">{img.label}</span>
              <div className="rounded-2xl overflow-hidden">
                <img src={img.src} alt={img.alt} className="max-h-[70dvh] object-contain" />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Growth Features — Grid 2 ── */}
      <Section className="items-center text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-10"><GradientText>Growth</GradientText> Features</h2>
        <div className="grid grid-cols-3 gap-12 w-full max-w-[95vw]">
          {[
            { src: "/assets/growth-news digest.png", alt: "News Digest", label: "News Digest" },
            { src: "/assets/growth-Route aware nudges.png", alt: "Route Aware Nudges", label: "Route Aware Nudges" },
            { src: "/assets/growth-trivia.png", alt: "Trivia", label: "Trivia" },
          ].map((img, i) => (
            <div key={i} className="flex flex-col items-center gap-4">
              <span className="text-lg font-display font-semibold text-zinc-700">{img.label}</span>
              <div className="rounded-2xl overflow-hidden">
                <img src={img.src} alt={img.alt} className="max-h-[70dvh] object-contain" />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Visual Identity (hidden) ──
      <Section className="items-center text-center">
        <div className="mb-10">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Visual <GradientText>Identity</GradientText></h2>
          <p className="text-zinc-500 text-xl max-w-3xl leading-relaxed">
            Smart Informational AI — structured, minimal, clean, card-based UI infused with elements of Indian culture and motifs.
          </p>
        </div>
        <div className="w-full max-w-[95vw] rounded-2xl overflow-hidden">
          <img
            src="/assets/visual-identity.png"
            alt="Visual Identity"
            className="w-full h-auto max-h-[80dvh] object-contain"
          />
        </div>
      </Section>
      */}

      {/* ── Design System (commented out) ──
      <Section className="items-center text-center">
        <h3 className="text-2xl md:text-4xl font-display font-bold text-zinc-900 mb-10">Design <GradientText>System</GradientText></h3>
        <Placeholder title="Design System" subtitle="Light to Dark mode translation, Components" className="w-full max-w-4xl" aspect="aspect-[4/3]" />
      </Section>
      */}

      {/* ── Design Team ── */}
      <Section>
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">The <GradientText>Design Team</GradientText></h2>
          <p className="text-zinc-500 text-xl max-w-3xl mx-auto leading-relaxed">
            An agile team of 8-10 members driving consistency through a robust Design System, daily knowledge sharing, and seamless collaboration.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            "Lead Product Design",
            "Product Designer",
            "Visual Designer",
            "2D & 3D Motion Design"
          ].map((role, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-6 p-10 rounded-3xl bg-white border border-zinc-200 hover:border-orange-300 transition-colors group">
              <div className="w-20 h-20 rounded-full bg-zinc-100 flex items-center justify-center border border-zinc-200 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-10 h-10 text-orange-500" />
              </div>
              <span className="text-zinc-900 font-display font-bold text-xl">{role}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ── AI-Powered Handoffs ── */}
      <ShowcaseSection
        title="AI-Powered Handoffs"
        imageSrc="/assets/design-dev-workflow.png"
        wide
      />
    </div>
  );
}

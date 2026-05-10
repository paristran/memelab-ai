"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Eye,
  ThumbsUp,
  Share2,
  ArrowRight,
  Lightbulb,
  Wand2,
  Rocket,
  Flame,
  Heart,
  MessageSquare,
  Skull,
  Music2,
  Cat,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/landing/navbar";
import Hero from "@/components/landing/hero";
import Features from "@/components/landing/features";
import Pricing from "@/components/landing/pricing";
import Footer from "@/components/landing/footer";
import { formatNumber } from "@/lib/utils";

const trendingMemes = [
  {
    id: 1,
    title: "When the AI generates fire",
    template: "Drake Hotline Bling",
    views: 284000,
    upvotes: 18400,
    shares: 3200,
    gradient: "from-amber-500 to-orange-600",
    icon: Flame,
  },
  {
    id: 2,
    title: "POV: Your code works first try",
    template: "Surprised Pikachu",
    views: 512000,
    upvotes: 42100,
    shares: 8700,
    gradient: "from-yellow-400 to-amber-500",
    icon: Heart,
  },
  {
    id: 3,
    title: "Monday morning standup be like",
    template: "This is Fine",
    views: 389000,
    upvotes: 28700,
    shares: 5100,
    gradient: "from-rose-500 to-red-600",
    icon: Skull,
  },
  {
    id: 4,
    title: "Gen Z explaining crypto to boomers",
    template: "Galaxy Brain",
    views: 678000,
    upvotes: 56200,
    shares: 12400,
    gradient: "from-violet-500 to-purple-600",
    icon: Lightbulb,
  },
  {
    id: 5,
    title: "The vibe check hits different",
    template: "Vibe Check",
    views: 156000,
    upvotes: 12300,
    shares: 2800,
    gradient: "from-cyan-500 to-blue-600",
    icon: MessageSquare,
  },
  {
    id: 6,
    title: "When the beat drops in your code",
    template: "Head Bopping Cat",
    views: 423000,
    upvotes: 34800,
    shares: 7200,
    gradient: "from-pink-500 to-rose-500",
    icon: Music2,
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Describe Your Vibe",
    description:
      "Type what you want. Be as chaotic or specific as you feel. Our AI gets it.",
    icon: Lightbulb,
    gradient: "from-meme-400 to-lime-500",
  },
  {
    step: "02",
    title: "AI Does Its Thing",
    description:
      "Our AI generates your meme in seconds. Pick a style, add text, or let it cook.",
    icon: Wand2,
    gradient: "from-pink-500 to-rose-500",
  },
  {
    step: "03",
    title: "Post & Go Viral",
    description:
      "Download, share, or enter it in a meme battle. Watch those upvotes rain in.",
    icon: Rocket,
    gradient: "from-cyan-400 to-blue-500",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <Hero />

      {/* Trending Memes Section */}
      <section id="trending" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-meme-400/30 bg-meme-400/10 px-4 py-1.5 text-sm font-semibold text-meme-300 mb-4">
              <Flame className="h-3.5 w-3.5" />
              Trending Now
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4">
              What&apos;s <span className="gradient-text">popping</span> right now
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              The hottest memes on the internet, fresh from the oven.
            </p>
          </motion.div>

          {/* Trending grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingMemes.map((meme, i) => (
              <motion.div
                key={meme.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Card className="meme-card group overflow-hidden h-full">
                  {/* Meme preview */}
                  <div
                    className={`relative h-48 bg-gradient-to-br ${meme.gradient} flex items-center justify-center overflow-hidden`}
                  >
                    <meme.icon className="h-20 w-20 text-white/20 group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-white font-bold text-sm truncate">
                        {meme.title}
                      </h3>
                      <p className="text-white/70 text-xs">
                        {meme.template}
                      </p>
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-500">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Eye className="h-3.5 w-3.5" />
                          {formatNumber(meme.views)}
                        </span>
                        <span className="flex items-center gap-1 text-meme-400">
                          <ThumbsUp className="h-3.5 w-3.5" />
                          {formatNumber(meme.upvotes)}
                        </span>
                      </div>
                      <span className="flex items-center gap-1">
                        <Share2 className="h-3.5 w-3.5" />
                        {formatNumber(meme.shares)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/templates">
              <Button variant="secondary" size="lg" className="group">
                See All Memes
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Features />

      {/* How It Works */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-meme-400/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-hot/5 rounded-full blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-meme-400/30 bg-meme-400/10 px-4 py-1.5 text-sm font-semibold text-meme-300 mb-4">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4">
              Three steps to{" "}
              <span className="gradient-text">meme glory</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {howItWorks.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                {/* Step number + icon */}
                <div className="relative inline-flex mb-6">
                  <div
                    className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${step.gradient} shadow-lg`}
                  >
                    <step.icon className="h-9 w-9 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 border-2 border-zinc-700 text-xs font-black text-meme-400">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>

                {/* Connector line (hidden on last item and mobile) */}
                {i < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 right-0 translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-zinc-700 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-14">
            <Link href="/create">
              <Button size="xl" className="group">
                Try It Now — It&apos;s Free
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Pricing />

      {/* Final CTA */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-6">
              Ready to make the internet{" "}
              <span className="gradient-text">laugh?</span>
            </h2>
            <p className="text-lg text-zinc-400 mb-10 max-w-xl mx-auto">
              Join 2M+ creators already making banger memes with MemeLab.
              No sign-up required to start.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/create">
                <Button size="xl" className="group">
                  <Cat className="h-5 w-5" />
                  Start Creating for Free
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

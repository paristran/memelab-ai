"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, TrendingUp, Users, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";

const floatingMemes = [
  { text: "Doge", x: "10%", y: "20%", delay: 0, rotate: -12, size: "lg" },
  { text: "Pepe", x: "80%", y: "15%", delay: 0.5, rotate: 8, size: "md" },
  { text: "Wojak", x: "15%", y: "70%", delay: 1, rotate: -5, size: "sm" },
  { text: "Chad", x: "75%", y: "65%", delay: 1.5, rotate: 15, size: "lg" },
  { text: "Cat", x: "50%", y: "10%", delay: 0.3, rotate: -8, size: "md" },
  { text: "Stonks", x: "90%", y: "40%", delay: 0.8, rotate: 10, size: "sm" },
  { text: "Based", x: "5%", y: "45%", delay: 1.2, rotate: -15, size: "sm" },
  { text: "GG", x: "60%", y: "75%", delay: 0.7, rotate: 6, size: "md" },
];

const stats = [
  { icon: Sparkles, label: "Memes Created", value: "5M+" },
  { icon: Users, label: "Creators", value: "2M+" },
  { icon: Crown, label: "Rank", value: "#1 AI" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-meme-400/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-hot/5 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(234,179,8,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(234,179,8,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating meme words */}
      {floatingMemes.map((meme, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.08, scale: 1 }}
          transition={{ delay: meme.delay, duration: 0.8, type: "spring" }}
          className="absolute font-black text-foreground pointer-events-none select-none hidden sm:block"
          style={{
            left: meme.x,
            top: meme.y,
            rotate: `${meme.rotate}deg`,
            fontSize: meme.size === "lg" ? "4rem" : meme.size === "md" ? "3rem" : "2rem",
          }}
        >
          {meme.text}
        </motion.span>
      ))}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 rounded-full border border-meme-400/30 bg-meme-400/10 px-4 py-1.5 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-meme-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-meme-400" />
          </span>
          <span className="text-sm font-semibold text-meme-300">
            Now with GPT-5 Vision + Meme DNA
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6"
        >
          <span className="gradient-text">Create. Remix.</span>
          <br />
          <span className="text-foreground">Go Viral.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10"
        >
          AI-powered meme creation for the internet generation.
          <br className="hidden sm:block" />
          Describe it, and watch the magic happen. No cap.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Link href="/create">
            <Button size="xl" className="group text-lg">
              <Sparkles className="h-5 w-5 group-hover:animate-wiggle" />
              Start Creating
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link href="#trending">
            <Button variant="secondary" size="xl" className="text-lg">
              <Play className="h-5 w-5" />
              Browse Memes
            </Button>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-wrap justify-center gap-8 sm:gap-16"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-meme-400/10">
                <stat.icon className="h-5 w-5 text-meme-400" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-black gradient-text">{stat.value}</div>
                <div className="text-xs text-zinc-500 font-medium">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="inline-flex flex-col items-center gap-2 text-zinc-600"
          >
            <span className="text-xs font-medium uppercase tracking-widest">Scroll to explore</span>
            <TrendingUp className="h-4 w-4 rotate-90" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

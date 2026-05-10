"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Wand2,
  LayoutGrid,
  Shuffle,
  Trophy,
  Swords,
  Code2,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Wand2,
    title: "AI Meme Generator",
    description:
      "Just describe your meme idea and our AI brings it to life. It literally reads your mind (almost).",
    color: "from-meme-400 to-lime-500",
    shadowColor: "shadow-meme-400/20",
    badge: "AI Powered",
  },
  {
    icon: LayoutGrid,
    title: "Template Library",
    description:
      "1000+ trending templates updated daily. From Drake to distracted boyfriend, we got you.",
    color: "from-lime-400 to-emerald-500",
    shadowColor: "shadow-lime-400/20",
    badge: "1000+",
  },
  {
    icon: Shuffle,
    title: "Meme Remixer",
    description:
      "Edit, remix, and make any meme your own. Mashup templates like a pro DJ but for memes.",
    color: "from-pink-500 to-rose-500",
    shadowColor: "shadow-pink-500/20",
    badge: "Remix",
  },
  {
    icon: Trophy,
    title: "Leaderboard",
    description:
      "Climb the ranks and become a meme legend. Top creators get featured and earn clout.",
    color: "from-amber-400 to-orange-500",
    shadowColor: "shadow-amber-400/20",
    badge: "Top Creators",
  },
  {
    icon: Swords,
    title: "Meme Battles",
    description:
      "Head-to-head meme competitions. Drop your best meme and let the community vote. May the best meme win.",
    color: "from-violet-500 to-purple-600",
    shadowColor: "shadow-violet-500/20",
    badge: "VS Mode",
  },
  {
    icon: Code2,
    title: "API Access",
    description:
      "For the devs and bot builders. Integrate meme generation into your apps, Discord bots, and more.",
    color: "from-cyan-400 to-blue-500",
    shadowColor: "shadow-cyan-400/20",
    badge: "Dev Tools",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-meme-400/30 bg-meme-400/10 px-4 py-1.5 text-sm font-semibold text-meme-300 mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4">
            Everything you need to{" "}
            <span className="gradient-text">go viral</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            From creation to domination. All the tools, none of the limits.
          </p>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={cardVariants}>
              <Card className="group relative overflow-hidden h-full hover:border-meme-400/50 transition-all duration-300">
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />

                <CardHeader>
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} ${feature.shadowColor} shadow-lg`}
                    >
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xs font-bold text-zinc-500 bg-zinc-800 px-3 py-1 rounded-full">
                      {feature.badge}
                    </span>
                  </div>
                  <CardTitle className="text-xl text-foreground group-hover:text-meme-400 transition-colors">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-zinc-400 text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Trophy,
  Medal,
  Award,
  TrendingUp,
  Eye,
  ThumbsUp,
  Share2,
  Sparkles,
  Crown,
  Flame,
  Star,
  ChevronRight,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";

const tabs = [
  { id: "today", label: "Top Today", icon: Flame },
  { id: "week", label: "This Week", icon: TrendingUp },
  { id: "alltime", label: "All Time", icon: Crown },
  { id: "rising", label: "Rising Stars", icon: Star },
];

const leaderboardData = [
  {
    rank: 1,
    creator: "MemeLord42",
    avatar: "ML",
    avatarGradient: "from-meme-400 to-lime-500",
    memeTitle: "When the AI generates absolute fire",
    views: 2840000,
    upvotes: 184000,
    shares: 32000,
    memeGradient: "from-amber-500 to-orange-600",
    badge: "Meme God",
  },
  {
    rank: 2,
    creator: "VibeCheck99",
    avatar: "VC",
    avatarGradient: "from-pink-500 to-rose-500",
    memeTitle: "POV: Your code works first try",
    views: 2120000,
    upvotes: 156000,
    shares: 28000,
    memeGradient: "from-yellow-400 to-amber-500",
    badge: "Legend",
  },
  {
    rank: 3,
    creator: "DankMaster",
    avatar: "DM",
    avatarGradient: "from-cyan-400 to-blue-500",
    memeTitle: "The vibe check hits different at 3am",
    views: 1890000,
    upvotes: 142000,
    shares: 24000,
    memeGradient: "from-violet-500 to-purple-600",
    badge: "Elite",
  },
  {
    rank: 4,
    creator: "CryptoMemes",
    avatar: "CM",
    avatarGradient: "from-lime-400 to-emerald-500",
    memeTitle: "Gen Z explaining crypto to boomers",
    views: 1560000,
    upvotes: 118000,
    shares: 21000,
    memeGradient: "from-green-400 to-emerald-600",
    badge: null,
  },
  {
    rank: 5,
    creator: "BasedArtist",
    avatar: "BA",
    avatarGradient: "from-orange-500 to-red-500",
    memeTitle: "Monday morning standup energy",
    views: 1340000,
    upvotes: 98000,
    shares: 18000,
    memeGradient: "from-rose-500 to-red-600",
    badge: null,
  },
  {
    rank: 6,
    creator: "WholesomeBean",
    avatar: "WB",
    avatarGradient: "from-pink-400 to-purple-500",
    memeTitle: "When your friend says something nice",
    views: 1120000,
    upvotes: 89000,
    shares: 16000,
    memeGradient: "from-pink-300 to-rose-400",
    badge: null,
  },
  {
    rank: 7,
    creator: "IronyKing",
    avatar: "IK",
    avatarGradient: "from-violet-400 to-indigo-500",
    memeTitle: "So meta it broke the internet",
    views: 980000,
    upvotes: 76000,
    shares: 14000,
    memeGradient: "from-indigo-500 to-blue-600",
    badge: null,
  },
  {
    rank: 8,
    creator: "NekoSupreme",
    avatar: "NS",
    avatarGradient: "from-amber-400 to-orange-500",
    memeTitle: "Cat judges you for existing",
    views: 876000,
    upvotes: 68000,
    shares: 12000,
    memeGradient: "from-amber-400 to-yellow-500",
    badge: null,
  },
  {
    rank: 9,
    creator: "GamerRage",
    avatar: "GR",
    avatarGradient: "from-red-500 to-rose-600",
    memeTitle: "Lag spike at the worst possible moment",
    views: 764000,
    upvotes: 58000,
    shares: 10000,
    memeGradient: "from-red-600 to-rose-700",
    badge: null,
  },
  {
    rank: 10,
    creator: "AnimeEnjoyer",
    avatar: "AE",
    avatarGradient: "from-pink-400 to-violet-500",
    memeTitle: "Every anime protagonist ever",
    views: 652000,
    upvotes: 48000,
    shares: 8500,
    memeGradient: "from-purple-500 to-pink-600",
    badge: null,
  },
];

function getRankStyle(rank: number) {
  switch (rank) {
    case 1:
      return {
        border: "border-yellow-400/50",
        bg: "bg-yellow-400/5",
        icon: Crown,
        iconColor: "text-yellow-400",
        glow: "shadow-yellow-400/10",
        label: "1st",
      };
    case 2:
      return {
        border: "border-zinc-300/50",
        bg: "bg-zinc-300/5",
        icon: Medal,
        iconColor: "text-zinc-300",
        glow: "shadow-zinc-300/10",
        label: "2nd",
      };
    case 3:
      return {
        border: "border-amber-600/50",
        bg: "bg-amber-600/5",
        icon: Award,
        iconColor: "text-amber-600",
        glow: "shadow-amber-600/10",
        label: "3rd",
      };
    default:
      return {
        border: "border-zinc-800",
        bg: "",
        icon: null,
        iconColor: "",
        glow: "",
        label: `#${rank}`,
      };
  }
}

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState("today");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-zinc-800">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-zinc-400 hover:text-foreground transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-lg font-bold flex items-center gap-2">
                <Trophy className="h-5 w-5 text-meme-400" />
                Leaderboard
              </h1>
              <p className="text-xs text-zinc-500">The hall of meme fame</p>
            </div>
          </div>
          <Link href="/create">
            <Button size="sm">
              <Plus className="h-4 w-4" />
              Submit Meme
            </Button>
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                activeTab === tab.id
                  ? "bg-meme-400/20 text-meme-400 border border-meme-400/30"
                  : "bg-zinc-800/50 text-zinc-400 border border-zinc-700 hover:border-zinc-600"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Top 3 podium */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[leaderboardData[1], leaderboardData[0], leaderboardData[2]].map((entry, displayIndex) => {
            const podiumRank = displayIndex === 0 ? 2 : displayIndex === 1 ? 1 : 3;
            const style = getRankStyle(podiumRank);

            return (
              <motion.div
                key={entry.rank}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: displayIndex * 0.1 }}
                className={podiumRank === 1 ? "sm:mt-0 order-2 sm:order-none" : ""}
              >
                <Card
                  className={`overflow-hidden ${style.border} ${style.bg} shadow-xl ${style.glow} ${
                    podiumRank === 1 ? "sm:scale-105" : ""
                  }`}
                >
                  <div
                    className={`relative h-36 bg-gradient-to-br ${entry.memeGradient} flex items-center justify-center`}
                  >
                    <span className="text-5xl font-black text-white/10">
                      {entry.memeTitle.slice(0, 8)}
                    </span>
                    <div className="absolute top-3 left-3">
                      {style.icon && (
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm ${style.iconColor}`}
                        >
                          <style.icon className="h-5 w-5" />
                        </div>
                      )}
                    </div>
                    <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm text-white font-black text-lg px-3 py-1 rounded-full">
                      {style.label}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`h-9 w-9 rounded-full bg-gradient-to-br ${entry.avatarGradient} flex items-center justify-center text-zinc-950 font-bold text-xs`}
                      >
                        {entry.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-foreground">
                          {entry.creator}
                        </p>
                        {entry.badge && (
                          <span className="text-[10px] font-bold text-meme-400 bg-meme-400/10 px-2 py-0.5 rounded-full">
                            {entry.badge}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-zinc-400 mb-3 line-clamp-1">
                      {entry.memeTitle}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-zinc-500">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" /> {formatNumber(entry.views)}
                      </span>
                      <span className="flex items-center gap-1 text-meme-400">
                        <ThumbsUp className="h-3 w-3" /> {formatNumber(entry.upvotes)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Rest of leaderboard */}
        <div className="space-y-3">
          {leaderboardData.slice(3).map((entry, i) => (
            <motion.div
              key={entry.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="hover:border-zinc-700 transition-all group cursor-pointer">
                <CardContent className="flex items-center gap-4 p-4">
                  {/* Rank */}
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-800 text-sm font-black text-zinc-400 flex-shrink-0">
                    {entry.rank}
                  </div>

                  {/* Meme preview */}
                  <div
                    className={`h-12 w-16 rounded-lg bg-gradient-to-br ${entry.memeGradient} flex-shrink-0`}
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <div
                        className={`h-6 w-6 rounded-full bg-gradient-to-br ${entry.avatarGradient} flex items-center justify-center text-zinc-950 font-bold text-[8px]`}
                      >
                        {entry.avatar}
                      </div>
                      <span className="text-sm font-bold text-foreground truncate">
                        {entry.creator}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 truncate mt-0.5">
                      {entry.memeTitle}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="hidden sm:flex items-center gap-4 text-xs text-zinc-500 flex-shrink-0">
                    <span className="flex items-center gap-1">
                      <Eye className="h-3 w-3" /> {formatNumber(entry.views)}
                    </span>
                    <span className="flex items-center gap-1 text-meme-400">
                      <ThumbsUp className="h-3 w-3" /> {formatNumber(entry.upvotes)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Share2 className="h-3 w-3" /> {formatNumber(entry.shares)}
                    </span>
                  </div>

                  {/* Arrow */}
                  <ChevronRight className="h-4 w-4 text-zinc-600 group-hover:text-meme-400 transition-colors flex-shrink-0" />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Card className="inline-block border-meme-400/20 bg-gradient-to-r from-meme-400/5 to-lime-500/5">
            <CardContent className="p-8">
              <Sparkles className="h-8 w-8 text-meme-400 mx-auto mb-4" />
              <h3 className="text-xl font-black mb-2">
                Think you can top the leaderboard?
              </h3>
              <p className="text-sm text-zinc-400 mb-6">
                Create a banger meme and let the community decide.
              </p>
              <Link href="/create">
                <Button size="lg">
                  <Sparkles className="h-4 w-4" />
                  Submit Your Meme
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

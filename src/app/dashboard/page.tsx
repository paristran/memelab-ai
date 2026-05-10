"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Plus,
  Sparkles,
  LayoutGrid,
  Image,
  Trophy,
  Swords,
  Settings,
  Eye,
  ThumbsUp,
  Share2,
  TrendingUp,
  Award,
  Flame,
  Star,
  ChevronRight,
  BarChart3,
  Bell,
  Search,
  Crown,
  Zap,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";

const sidebarItems = [
  { icon: Plus, label: "Create", href: "/create", active: false },
  { icon: LayoutGrid, label: "Templates", href: "/templates", active: false },
  { icon: Image, label: "My Memes", href: "#my-memes", active: true },
  { icon: Trophy, label: "Leaderboard", href: "/leaderboard", active: false },
  { icon: Swords, label: "Battles", href: "#battles", active: false },
  { icon: Settings, label: "Settings", href: "#settings", active: false },
];

const stats = [
  { icon: Image, label: "Memes Created", value: "247", change: "+12 this week", color: "text-meme-400" },
  { icon: Eye, label: "Total Views", value: "1.2M", change: "+89K this week", color: "text-cyan-400" },
  { icon: ThumbsUp, label: "Upvotes", value: "84.2K", change: "+3.4K this week", color: "text-lime-400" },
  { icon: Share2, label: "Shares", value: "12.8K", change: "+620 this week", color: "text-pink-400" },
];

const recentMemes = [
  { id: 1, title: "When the code compiles", views: 45200, upvotes: 3200, gradient: "from-meme-400 to-orange-500" },
  { id: 2, title: "Monday standup vibes", views: 28100, upvotes: 2100, gradient: "from-pink-500 to-rose-500" },
  { id: 3, title: "Senior dev code review", views: 67300, upvotes: 5400, gradient: "from-violet-500 to-purple-600" },
  { id: 4, title: "POV: Deploying on Friday", views: 34500, upvotes: 2800, gradient: "from-cyan-500 to-blue-600" },
  { id: 5, title: "The AI gets my humor now", views: 89100, upvotes: 7200, gradient: "from-lime-400 to-emerald-500" },
  { id: 6, title: "Bug? What bug?", views: 52800, upvotes: 4100, gradient: "from-amber-500 to-red-500" },
];

const trendingTemplates = [
  { name: "Drake Hotline", uses: "1.2M", gradient: "from-meme-400 to-orange-500" },
  { name: "Distracted BF", uses: "980K", gradient: "from-pink-500 to-rose-500" },
  { name: "This is Fine", uses: "870K", gradient: "from-red-500 to-orange-500" },
  { name: "Galaxy Brain", uses: "760K", gradient: "from-violet-500 to-blue-500" },
  { name: "Stonks", uses: "650K", gradient: "from-lime-400 to-emerald-500" },
];

const badges = [
  { icon: Flame, label: "Hot Streak", desc: "7 days in a row", color: "from-orange-500 to-red-500" },
  { icon: Star, label: "Rising Star", desc: "100+ upvotes", color: "from-meme-400 to-amber-500" },
  { icon: Crown, label: "Meme Lord", desc: "500+ memes", color: "from-violet-500 to-purple-600" },
  { icon: Zap, label: "Speed Demon", desc: "50 memes in a day", color: "from-cyan-400 to-blue-500" },
];

export default function Dashboard() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-zinc-800 bg-zinc-950/50 p-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 px-3 py-4 mb-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-meme-400 to-lime-500">
            <Sparkles className="h-4 w-4 text-zinc-950" />
          </div>
          <span className="text-lg font-extrabold">
            <span className="gradient-text">Meme</span>Lab
          </span>
        </Link>

        {/* Quick create */}
        <Link href="/create" className="mb-6">
          <Button className="w-full" size="lg">
            <Plus className="h-5 w-5" />
            Create Meme
          </Button>
        </Link>

        {/* Nav items */}
        <nav className="flex-1 space-y-1">
          {sidebarItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                item.active
                  ? "bg-meme-400/10 text-meme-400 border border-meme-400/20"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* User profile */}
        <div className="border-t border-zinc-800 pt-4 mt-4">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-meme-400 to-lime-500 flex items-center justify-center text-zinc-950 font-bold text-sm">
              ML
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">MemeLord42</p>
              <p className="text-xs text-zinc-500">Creator Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <header className="sticky top-0 z-40 glass border-b border-zinc-800">
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-4">
              <button
                className="lg:hidden p-2 text-zinc-400 hover:text-foreground"
                onClick={() => setMobileNavOpen(!mobileNavOpen)}
              >
                <BarChart3 className="h-5 w-5" />
              </button>
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Search memes, templates..."
                  className="h-10 w-72 pl-10 pr-4 rounded-xl bg-zinc-800/50 border border-zinc-700 text-sm text-foreground placeholder:text-zinc-500 focus:outline-none focus:border-meme-400/50 focus:ring-1 focus:ring-meme-400/25"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2 text-zinc-400 hover:text-meme-400 transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-meme-400 rounded-full" />
              </button>
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-meme-400 to-lime-500 flex items-center justify-center text-zinc-950 font-bold text-sm lg:hidden">
                ML
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-8 max-w-7xl mx-auto">
          {/* Welcome */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black">
                Welcome back, <span className="gradient-text">MemeLord42</span>
              </h1>
              <p className="text-zinc-400 text-sm mt-1">
                Your memes are absolutely popping off. Keep cooking.
              </p>
            </div>
            <Link href="/create">
              <Button size="lg" className="group">
                <Sparkles className="h-5 w-5 group-hover:animate-wiggle" />
                Quick Create
              </Button>
            </Link>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Card className="hover:border-zinc-700 transition-colors">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <stat.icon className={`h-5 w-5 ${stat.color}`} />
                      <span className="text-xs text-zinc-500 font-medium flex items-center gap-1">
                        <TrendingUp className="h-3 w-3 text-lime-400" />
                        {stat.change}
                      </span>
                    </div>
                    <div className="text-2xl font-black text-foreground">{stat.value}</div>
                    <div className="text-xs text-zinc-500 mt-1">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Main content grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Memes - 2 cols */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Recent Memes</h2>
                <Button variant="ghost" size="sm" className="text-zinc-400">
                  View All <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {recentMemes.map((meme, i) => (
                  <motion.div
                    key={meme.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Card className="meme-card overflow-hidden group cursor-pointer">
                      <div
                        className={`h-32 bg-gradient-to-br ${meme.gradient} flex items-center justify-center relative`}
                      >
                        <Image className="h-12 w-12 text-white/20 group-hover:scale-110 transition-transform" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-2 left-3 right-3">
                          <p className="text-white font-bold text-sm truncate">{meme.title}</p>
                        </div>
                      </div>
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between text-xs text-zinc-500">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" /> {formatNumber(meme.views)}
                          </span>
                          <span className="flex items-center gap-1 text-meme-400">
                            <ThumbsUp className="h-3 w-3" /> {formatNumber(meme.upvotes)}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right sidebar content */}
            <div className="space-y-6">
              {/* Leaderboard position */}
              <Card className="border-meme-400/30 bg-gradient-to-br from-zinc-900 to-zinc-900">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-meme-400" />
                    Your Rank
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end gap-3 mb-3">
                    <span className="text-4xl font-black gradient-text">#42</span>
                    <span className="text-sm text-lime-400 font-medium mb-1 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" /> +5 this week
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500">
                    Top 2% of all creators. Keep grinding!
                  </p>
                  <Link href="/leaderboard">
                    <Button variant="outline" size="sm" className="w-full mt-3">
                      View Leaderboard
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Trending templates */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Flame className="h-4 w-4 text-meme-400" />
                    Trending Templates
                  </CardTitle>
                  <CardDescription>What everyone is using right now</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {trendingTemplates.map((template) => (
                    <div
                      key={template.name}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800/50 transition-colors cursor-pointer group"
                    >
                      <div
                        className={`h-10 w-10 rounded-lg bg-gradient-to-br ${template.gradient} flex items-center justify-center flex-shrink-0`}
                      >
                        <Image className="h-4 w-4 text-white/70" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {template.name}
                        </p>
                        <p className="text-xs text-zinc-500">{template.uses} uses</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-zinc-600 group-hover:text-meme-400 transition-colors" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Badges */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Award className="h-4 w-4 text-meme-400" />
                    Badges & Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {badges.map((badge) => (
                      <div
                        key={badge.label}
                        className="flex flex-col items-center text-center p-3 rounded-xl bg-zinc-800/30 hover:bg-zinc-800/50 transition-colors cursor-pointer"
                      >
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${badge.color} mb-2`}
                        >
                          <badge.icon className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xs font-bold text-foreground">
                          {badge.label}
                        </span>
                        <span className="text-[10px] text-zinc-500">{badge.desc}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

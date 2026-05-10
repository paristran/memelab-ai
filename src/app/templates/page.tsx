"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Search,
  TrendingUp,
  Clock,
  Filter,
  Eye,
  Star,
  ChevronDown,
  Sparkles,
  Heart,
  Cat,
  Gamepad2,
  Briefcase,
  GraduationCap,
  Laugh,
  Flame,
  ThumbsUp,
  LayoutGrid,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";

const categories = [
  { id: "all", label: "All", icon: LayoutGrid },
  { id: "reaction", label: "Reaction", icon: Flame },
  { id: "animals", label: "Animals", icon: Cat },
  { id: "anime", label: "Anime", icon: Sparkles },
  { id: "gaming", label: "Gaming", icon: Gamepad2 },
  { id: "relatable", label: "Relatable", icon: Laugh },
  { id: "work", label: "Work", icon: Briefcase },
  { id: "school", label: "School", icon: GraduationCap },
];

const templates = [
  {
    id: 1,
    name: "Drake Hotline Bling",
    category: "reaction",
    uses: 1240000,
    rating: 4.9,
    gradient: "from-meme-400 to-orange-500",
    trending: true,
  },
  {
    id: 2,
    name: "Distracted Boyfriend",
    category: "reaction",
    uses: 982000,
    rating: 4.8,
    gradient: "from-pink-500 to-rose-500",
    trending: true,
  },
  {
    id: 3,
    name: "This is Fine",
    category: "relatable",
    uses: 872000,
    rating: 4.9,
    gradient: "from-red-500 to-orange-500",
    trending: false,
  },
  {
    id: 4,
    name: "Surprised Pikachu",
    category: "reaction",
    uses: 760000,
    rating: 4.7,
    gradient: "from-yellow-400 to-amber-500",
    trending: true,
  },
  {
    id: 5,
    name: "Expanding Brain",
    category: "reaction",
    uses: 654000,
    rating: 4.6,
    gradient: "from-violet-500 to-purple-600",
    trending: false,
  },
  {
    id: 6,
    name: "Change My Mind",
    category: "relatable",
    uses: 598000,
    rating: 4.5,
    gradient: "from-cyan-500 to-blue-600",
    trending: false,
  },
  {
    id: 7,
    name: "Cat Judging You",
    category: "animals",
    uses: 521000,
    rating: 4.8,
    gradient: "from-amber-400 to-yellow-500",
    trending: true,
  },
  {
    id: 8,
    name: "Anime Reaction",
    category: "anime",
    uses: 487000,
    rating: 4.4,
    gradient: "from-pink-400 to-violet-500",
    trending: false,
  },
  {
    id: 9,
    name: "Gamer Rage",
    category: "gaming",
    uses: 445000,
    rating: 4.3,
    gradient: "from-red-600 to-rose-600",
    trending: false,
  },
  {
    id: 10,
    name: "Stonks",
    category: "work",
    uses: 412000,
    rating: 4.6,
    gradient: "from-lime-400 to-emerald-500",
    trending: true,
  },
  {
    id: 11,
    name: "Homework? Nah",
    category: "school",
    uses: 389000,
    rating: 4.5,
    gradient: "from-blue-400 to-indigo-500",
    trending: false,
  },
  {
    id: 12,
    name: "Doggo Supreme",
    category: "animals",
    uses: 356000,
    rating: 4.7,
    gradient: "from-orange-400 to-amber-500",
    trending: false,
  },
  {
    id: 13,
    name: "Monday Mood",
    category: "work",
    uses: 334000,
    rating: 4.4,
    gradient: "from-zinc-500 to-zinc-600",
    trending: false,
  },
  {
    id: 14,
    name: "Naruto Run",
    category: "anime",
    uses: 298000,
    rating: 4.2,
    gradient: "from-orange-500 to-red-500",
    trending: false,
  },
  {
    id: 15,
    name: "Exam Cramming",
    category: "school",
    uses: 276000,
    rating: 4.6,
    gradient: "from-teal-400 to-cyan-500",
    trending: true,
  },
];

type SortOption = "trending" | "newest" | "popular" | "rating";

export default function TemplatesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("trending");
  const [showSort, setShowSort] = useState(false);

  const filteredTemplates = templates
    .filter((t) => {
      const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        activeCategory === "all" || t.category === activeCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "popular":
          return b.uses - a.uses;
        case "rating":
          return b.rating - a.rating;
        case "newest":
          return b.id - a.id;
        default:
          if (a.trending && !b.trending) return -1;
          if (!a.trending && b.trending) return 1;
          return b.uses - a.uses;
      }
    });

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
              <h1 className="text-lg font-bold">Template Library</h1>
              <p className="text-xs text-zinc-500">1000+ templates ready to meme</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Search and filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search templates..."
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-zinc-800/50 border border-zinc-700 text-sm text-foreground placeholder:text-zinc-500 focus:outline-none focus:border-meme-400/50 focus:ring-1 focus:ring-meme-400/25"
            />
          </div>

          <div className="relative">
            <Button
              variant="secondary"
              onClick={() => setShowSort(!showSort)}
              className="w-full sm:w-auto"
            >
              <Filter className="h-4 w-4" />
              Sort: {sortBy.charAt(0).toUpperCase() + sortBy.slice(1)}
              <ChevronDown className="h-4 w-4" />
            </Button>
            <AnimatePresence>
              {showSort && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="absolute right-0 top-full mt-2 w-44 rounded-xl bg-zinc-800 border border-zinc-700 shadow-xl z-50 overflow-hidden"
                >
                  {(["trending", "newest", "popular", "rating"] as SortOption[]).map(
                    (option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setSortBy(option);
                          setShowSort(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                          sortBy === option
                            ? "text-meme-400 bg-meme-400/10"
                            : "text-zinc-300 hover:bg-zinc-700"
                        }`}
                      >
                        {option.charAt(0).toUpperCase() + option.slice(1)}
                      </button>
                    )
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${
                activeCategory === cat.id
                  ? "bg-meme-400/20 text-meme-400 border border-meme-400/30"
                  : "bg-zinc-800/50 text-zinc-400 border border-zinc-700 hover:border-zinc-600"
              }`}
            >
              <cat.icon className="h-3.5 w-3.5" />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Template grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredTemplates.map((template, i) => (
              <motion.div
                key={template.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.03 }}
              >
                <Link href={`/create`}>
                  <Card className="meme-card overflow-hidden group cursor-pointer h-full">
                    <div
                      className={`relative h-40 bg-gradient-to-br ${template.gradient} flex items-center justify-center overflow-hidden`}
                    >
                      <LayoutGrid className="h-16 w-16 text-white/15 group-hover:scale-110 transition-transform duration-500" />
                      {template.trending && (
                        <span className="absolute top-2 right-2 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-xs font-bold text-meme-400 px-2 py-0.5 rounded-full">
                          <TrendingUp className="h-3 w-3" />
                          Trending
                        </span>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-sm text-foreground mb-2 group-hover:text-meme-400 transition-colors">
                        {template.name}
                      </h3>
                      <div className="flex items-center justify-between text-xs text-zinc-500">
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {formatNumber(template.uses)} uses
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-meme-400" />
                          {template.rating}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-20">
            <Heart className="h-12 w-12 text-zinc-700 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-zinc-400">No templates found</h3>
            <p className="text-sm text-zinc-600 mt-1">
              Try a different search or category
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

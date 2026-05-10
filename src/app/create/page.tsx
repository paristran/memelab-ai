"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowLeft,
  Download,
  Share2,
  Shuffle,
  Save,
  Loader2,
  Wand2,
  Image as ImageIcon,
  Type,
  Palette,
  ChevronRight,
  Check,
  RotateCcw,
  MessageSquare,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const styles = [
  { id: "classic", label: "Classic", emoji: "OG", desc: "Impact font, classic meme vibes" },
  { id: "deep-fried", label: "Deep Fried", emoji: "DF", desc: "Extra crispy, maximum chaos" },
  { id: "wholesome", label: "Wholesome", emoji: "WS", desc: "Pure, clean, feel-good energy" },
  { id: "ironic", label: "Ironic", emoji: "IR", desc: "So meta it hurts" },
  { id: "anime", label: "Anime", emoji: "AN", desc: "Weeb energy, manga style" },
  { id: "corporate", label: "Corporate", emoji: "CP", desc: "LinkedIn ready, professional chaos" },
];

const sampleTemplates = [
  { name: "Drake Hotline Bling", gradient: "from-meme-400 to-orange-500" },
  { name: "Distracted Boyfriend", gradient: "from-pink-500 to-rose-500" },
  { name: "This is Fine", gradient: "from-red-500 to-orange-500" },
  { name: "Surprised Pikachu", gradient: "from-yellow-400 to-amber-500" },
  { name: "Expanding Brain", gradient: "from-violet-500 to-purple-600" },
  { name: "Change My Mind", gradient: "from-cyan-500 to-blue-600" },
];

type GenerationState = "idle" | "generating" | "done";

export default function CreatePage() {
  const [description, setDescription] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("classic");
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [genState, setGenState] = useState<GenerationState>("idle");
  const [topText, setTopText] = useState("");
  const [bottomText, setBottomText] = useState("");

  const handleGenerate = () => {
    if (!description.trim()) return;
    setGenState("generating");
    setTimeout(() => {
      setGenState("done");
    }, 2500);
  };

  const handleRegenerate = () => {
    setGenState("generating");
    setTimeout(() => {
      setGenState("done");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top nav */}
      <header className="sticky top-0 z-40 glass border-b border-zinc-800">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-zinc-400 hover:text-foreground transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-lg font-bold">Create a Meme</h1>
              <p className="text-xs text-zinc-500">Let the AI cook</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Save className="h-4 w-4" />
              <span className="hidden sm:inline">Save Draft</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left panel - Controls */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description input */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-meme-400" />
                  Describe Your Meme
                </CardTitle>
              </CardHeader>
              <CardContent>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the vibe... e.g., 'When the code works but you have no idea why' or 'Cat judging you for eating at 3am'"
                  className="w-full h-32 rounded-xl bg-zinc-800/50 border border-zinc-700 px-4 py-3 text-sm text-foreground placeholder:text-zinc-500 focus:outline-none focus:border-meme-400/50 focus:ring-1 focus:ring-meme-400/25 resize-none"
                />
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-zinc-600">
                    {description.length}/500
                  </span>
                  <span className="text-xs text-zinc-600">
                    Be as chaotic as you want
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Style selector */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Palette className="h-4 w-4 text-meme-400" />
                  Meme Style
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {styles.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setSelectedStyle(style.id)}
                      className={`flex flex-col items-center p-3 rounded-xl border-2 text-center transition-all ${
                        selectedStyle === style.id
                          ? "border-meme-400 bg-meme-400/10 text-meme-400"
                          : "border-zinc-800 bg-zinc-800/30 text-zinc-400 hover:border-zinc-600"
                      }`}
                    >
                      <span className="text-lg font-black mb-1">{style.emoji}</span>
                      <span className="text-xs font-bold">{style.label}</span>
                      <span className="text-[10px] text-zinc-500 mt-0.5 hidden sm:block">
                        {style.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Optional template picker */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <ImageIcon className="h-4 w-4 text-meme-400" />
                  Template <span className="text-xs text-zinc-500 font-normal">(optional)</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2">
                  {sampleTemplates.map((template) => (
                    <button
                      key={template.name}
                      onClick={() =>
                        setSelectedTemplate(
                          selectedTemplate === template.name ? null : template.name
                        )
                      }
                      className={`relative rounded-xl overflow-hidden h-20 transition-all ${
                        selectedTemplate === template.name
                          ? "ring-2 ring-meme-400 ring-offset-2 ring-offset-zinc-900 scale-105"
                          : "opacity-70 hover:opacity-100"
                      }`}
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${template.gradient} flex items-center justify-center`}
                      >
                        <span className="text-[10px] font-bold text-white text-center px-1 leading-tight">
                          {template.name}
                        </span>
                      </div>
                      {selectedTemplate === template.name && (
                        <div className="absolute top-1 right-1 h-4 w-4 bg-meme-400 rounded-full flex items-center justify-center">
                          <Check className="h-3 w-3 text-zinc-950" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Caption editor */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Type className="h-4 w-4 text-meme-400" />
                  Custom Captions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <input
                  type="text"
                  value={topText}
                  onChange={(e) => setTopText(e.target.value)}
                  placeholder="Top text..."
                  className="w-full h-10 rounded-xl bg-zinc-800/50 border border-zinc-700 px-4 text-sm text-foreground placeholder:text-zinc-500 focus:outline-none focus:border-meme-400/50"
                />
                <input
                  type="text"
                  value={bottomText}
                  onChange={(e) => setBottomText(e.target.value)}
                  placeholder="Bottom text..."
                  className="w-full h-10 rounded-xl bg-zinc-800/50 border border-zinc-700 px-4 text-sm text-foreground placeholder:text-zinc-500 focus:outline-none focus:border-meme-400/50"
                />
              </CardContent>
            </Card>

            {/* Generate button */}
            <Button
              size="xl"
              className="w-full group"
              onClick={handleGenerate}
              disabled={genState === "generating" || !description.trim()}
            >
              {genState === "generating" ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  AI is cooking...
                </>
              ) : (
                <>
                  <Wand2 className="h-5 w-5 group-hover:animate-wiggle" />
                  Generate Meme
                  <Send className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </Button>
          </div>

          {/* Right panel - Preview */}
          <div className="lg:col-span-3">
            <Card className="sticky top-20 min-h-[600px]">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <AnimatePresence mode="wait">
                  {genState === "idle" && (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-24 text-center"
                    >
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-zinc-800 mb-6">
                        <Sparkles className="h-10 w-10 text-zinc-600" />
                      </div>
                      <h3 className="text-lg font-bold text-zinc-400 mb-2">
                        Your meme will appear here
                      </h3>
                      <p className="text-sm text-zinc-600 max-w-sm">
                        Describe your meme, pick a style, and hit Generate. The AI will handle the rest.
                      </p>
                    </motion.div>
                  )}

                  {genState === "generating" && (
                    <motion.div
                      key="generating"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex flex-col items-center justify-center py-24"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-meme-400 to-lime-500 mb-6"
                      >
                        <Sparkles className="h-10 w-10 text-zinc-950" />
                      </motion.div>
                      <motion.h3
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="text-lg font-bold gradient-text mb-2"
                      >
                        AI is cooking your meme...
                      </motion.h3>
                      <p className="text-sm text-zinc-500">
                        Adding just the right amount of chaos
                      </p>
                      <div className="flex gap-1.5 mt-4">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            animate={{ scale: [1, 1.5, 1] }}
                            transition={{
                              repeat: Infinity,
                              duration: 0.8,
                              delay: i * 0.2,
                            }}
                            className="h-2 w-2 rounded-full bg-meme-400"
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {genState === "done" && (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="space-y-6"
                    >
                      {/* Meme result */}
                      <div className="relative rounded-2xl overflow-hidden border-2 border-meme-400/30">
                        <div className="aspect-square sm:aspect-video bg-gradient-to-br from-meme-400 via-lime-500 to-pink-500 flex items-center justify-center relative">
                          {/* Simulated meme content */}
                          <div className="absolute inset-0 bg-black/20" />
                          <div className="relative text-center p-8">
                            <div className="bg-white/95 text-zinc-950 px-6 py-2 rounded-lg mb-4 inline-block">
                              <p className="font-black text-xl sm:text-2xl uppercase tracking-wide">
                                {topText || "YOUR MEME HERE"}
                              </p>
                            </div>
                            <div className="mt-8">
                              <div className="bg-zinc-900/90 h-32 sm:h-48 w-64 sm:w-80 rounded-xl flex items-center justify-center mx-auto border-2 border-dashed border-zinc-700">
                                <ImageIcon className="h-12 w-12 text-zinc-600" />
                              </div>
                            </div>
                            <div className="bg-white/95 text-zinc-950 px-6 py-2 rounded-lg mt-4 inline-block">
                              <p className="font-black text-xl sm:text-2xl uppercase tracking-wide">
                                {bottomText || "AI GENERATED CONTENT"}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex flex-wrap gap-3">
                        <Button className="flex-1 min-w-[120px]">
                          <Download className="h-4 w-4" />
                          Download
                        </Button>
                        <Button variant="secondary" className="flex-1 min-w-[120px]">
                          <Share2 className="h-4 w-4" />
                          Share
                        </Button>
                        <Button
                          variant="outline"
                          className="flex-1 min-w-[120px]"
                          onClick={handleRegenerate}
                        >
                          <RotateCcw className="h-4 w-4" />
                          Remix
                        </Button>
                        <Button variant="ghost" className="flex-1 min-w-[120px]">
                          <Save className="h-4 w-4" />
                          Save
                        </Button>
                      </div>

                      {/* Meme info */}
                      <div className="flex items-center justify-between p-4 rounded-xl bg-zinc-800/30 border border-zinc-800">
                        <div>
                          <p className="text-xs text-zinc-500">Style</p>
                          <p className="text-sm font-bold text-meme-400 capitalize">
                            {selectedStyle}
                          </p>
                        </div>
                        {selectedTemplate && (
                          <div>
                            <p className="text-xs text-zinc-500">Template</p>
                            <p className="text-sm font-bold text-foreground">
                              {selectedTemplate}
                            </p>
                          </div>
                        )}
                        <div>
                          <p className="text-xs text-zinc-500">AI Model</p>
                          <p className="text-sm font-bold text-foreground">MemeGen v4</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

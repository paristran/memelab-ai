"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, Zap, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

const plans = [
  {
    name: "Free",
    icon: Zap,
    price: "$0",
    period: "forever",
    description: "Perfect for getting started and testing the vibes.",
    features: [
      "10 AI memes per day",
      "Basic templates",
      "Community access",
      "Meme battles (basic)",
      "Watermark on memes",
    ],
    cta: "Get Started Free",
    variant: "secondary" as const,
    popular: false,
  },
  {
    name: "Creator",
    icon: Sparkles,
    price: "$6",
    period: "/mo",
    description: "For the serious meme connoisseur. No limits, all vibes.",
    features: [
      "Unlimited AI meme generation",
      "Premium templates",
      "No watermark",
      "Priority generation speed",
      "Meme battles (ranked)",
      "Custom style presets",
      "Early access to new features",
    ],
    cta: "Start Creating",
    variant: "default" as const,
    popular: true,
  },
  {
    name: "Pro",
    icon: Crown,
    price: "$14",
    period: "/mo",
    description: "For brands, devs, and meme entrepreneurs. Full power.",
    features: [
      "Everything in Creator",
      "API access (10K calls/mo)",
      "Batch generation",
      "Brand tools & kits",
      "Advanced analytics",
      "Priority support",
      "Custom model training",
      "White-label export",
    ],
    cta: "Go Pro",
    variant: "hot" as const,
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-meme-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-meme-400/30 bg-meme-400/10 px-4 py-1.5 text-sm font-semibold text-meme-300 mb-4">
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4">
            Pick your{" "}
            <span className="gradient-text">meme tier</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Start free, upgrade when you are hooked. No hidden fees, no cap.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={plan.popular ? "md:-mt-4 md:mb-[-16px]" : ""}
            >
              <Card
                className={`relative h-full flex flex-col ${
                  plan.popular
                    ? "border-meme-400/50 shadow-2xl shadow-meme-400/10"
                    : "hover:border-zinc-700"
                } transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-meme-400 to-lime-500 text-zinc-950 px-4 py-1 rounded-full text-xs font-bold">
                      <Sparkles className="h-3 w-3" />
                      Most Popular
                    </span>
                  </div>
                )}

                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        plan.popular
                          ? "bg-gradient-to-br from-meme-400 to-lime-500"
                          : plan.name === "Pro"
                          ? "bg-gradient-to-br from-pink-500 to-rose-500"
                          : "bg-zinc-800"
                      }`}
                    >
                      <plan.icon
                        className={`h-5 w-5 ${
                          plan.name === "Free" ? "text-zinc-300" : "text-white"
                        }`}
                      />
                    </div>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  </div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>

                <CardContent className="flex-1">
                  {/* Price */}
                  <div className="mb-6">
                    <span className="text-4xl font-black gradient-text">
                      {plan.price}
                    </span>
                    <span className="text-zinc-500 text-sm ml-1">
                      {plan.period}
                    </span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-zinc-300"
                      >
                        <Check
                          className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                            plan.popular
                              ? "text-meme-400"
                              : plan.name === "Pro"
                              ? "text-pink-500"
                              : "text-zinc-500"
                          }`}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    variant={plan.variant}
                    className="w-full"
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

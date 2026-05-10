"use client";

import React from "react";
import Link from "next/link";
import { Zap, MessageCircle, Globe, Users } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Create Memes", href: "/create" },
    { label: "Templates", href: "/templates" },
    { label: "Leaderboard", href: "/leaderboard" },
    { label: "Pricing", href: "#pricing" },
    { label: "API Docs", href: "#" },
  ],
  Community: [
    { label: "Discord", href: "#" },
    { label: "Twitter", href: "#" },
    { label: "Reddit", href: "#" },
    { label: "Meme Battles", href: "#" },
    { label: "Blog", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Contact", href: "#" },
  ],
};

const socialLinks = [
  { icon: MessageCircle, href: "#", label: "Twitter" },
  { icon: Globe, href: "#", label: "GitHub" },
  { icon: Users, href: "#", label: "Discord" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-meme-400 to-lime-500">
                <Zap className="h-4 w-4 text-zinc-950" />
              </div>
              <span className="text-lg font-extrabold">
                <span className="gradient-text">Meme</span>Lab
              </span>
            </Link>
            <p className="text-sm text-zinc-500 mb-6 max-w-xs">
              The internet&apos;s favorite meme factory. Create, remix, and go viral
              with the power of AI.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-800 text-zinc-400 hover:text-meme-400 hover:bg-zinc-800/80 transition-colors"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-bold text-foreground mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 hover:text-meme-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            &copy; {new Date().getFullYear()} MemeLab. All rights reserved. Made with
            memes and AI.
          </p>
          <p className="text-xs text-zinc-700">
            No memes were harmed in the making of this platform.
          </p>
        </div>
      </div>
    </footer>
  );
}

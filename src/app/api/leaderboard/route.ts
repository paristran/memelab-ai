import { NextResponse } from "next/server";

const leaderboardEntries = [
  {
    rank: 1,
    creatorId: "u1",
    creatorName: "MemeLord42",
    memeId: "m1",
    memeTitle: "When the AI generates absolute fire",
    views: 2840000,
    upvotes: 184000,
    shares: 32000,
    createdAt: new Date().toISOString(),
  },
  {
    rank: 2,
    creatorId: "u2",
    creatorName: "VibeCheck99",
    memeId: "m2",
    memeTitle: "POV: Your code works first try",
    views: 2120000,
    upvotes: 156000,
    shares: 28000,
    createdAt: new Date().toISOString(),
  },
  {
    rank: 3,
    creatorId: "u3",
    creatorName: "DankMaster",
    memeId: "m3",
    memeTitle: "The vibe check hits different at 3am",
    views: 1890000,
    upvotes: 142000,
    shares: 24000,
    createdAt: new Date().toISOString(),
  },
  {
    rank: 4,
    creatorId: "u4",
    creatorName: "CryptoMemes",
    memeId: "m4",
    memeTitle: "Gen Z explaining crypto to boomers",
    views: 1560000,
    upvotes: 118000,
    shares: 21000,
    createdAt: new Date().toISOString(),
  },
  {
    rank: 5,
    creatorId: "u5",
    creatorName: "BasedArtist",
    memeId: "m5",
    memeTitle: "Monday morning standup energy",
    views: 1340000,
    upvotes: 98000,
    shares: 18000,
    createdAt: new Date().toISOString(),
  },
  {
    rank: 6,
    creatorId: "u6",
    creatorName: "WholesomeBean",
    memeId: "m6",
    memeTitle: "When your friend says something nice",
    views: 1120000,
    upvotes: 89000,
    shares: 16000,
    createdAt: new Date().toISOString(),
  },
  {
    rank: 7,
    creatorId: "u7",
    creatorName: "IronyKing",
    memeId: "m7",
    memeTitle: "So meta it broke the internet",
    views: 980000,
    upvotes: 76000,
    shares: 14000,
    createdAt: new Date().toISOString(),
  },
  {
    rank: 8,
    creatorId: "u8",
    creatorName: "NekoSupreme",
    memeId: "m8",
    memeTitle: "Cat judges you for existing",
    views: 876000,
    upvotes: 68000,
    shares: 12000,
    createdAt: new Date().toISOString(),
  },
  {
    rank: 9,
    creatorId: "u9",
    creatorName: "GamerRage",
    memeId: "m9",
    memeTitle: "Lag spike at the worst possible moment",
    views: 764000,
    upvotes: 58000,
    shares: 10000,
    createdAt: new Date().toISOString(),
  },
  {
    rank: 10,
    creatorId: "u10",
    creatorName: "AnimeEnjoyer",
    memeId: "m10",
    memeTitle: "Every anime protagonist ever",
    views: 652000,
    upvotes: 48000,
    shares: 8500,
    createdAt: new Date().toISOString(),
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const period = searchParams.get("period") || "today";
  const limit = parseInt(searchParams.get("limit") || "10", 10);

  // In production, this would query a database filtered by period
  const entries = leaderboardEntries.slice(0, limit);

  return NextResponse.json({
    success: true,
    period,
    entries,
    total: leaderboardEntries.length,
    lastUpdated: new Date().toISOString(),
  });
}

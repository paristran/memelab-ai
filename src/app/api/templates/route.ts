import { NextResponse } from "next/server";

const templates = [
  {
    id: "t1",
    name: "Drake Hotline Bling",
    category: "reaction",
    uses: 1240000,
    rating: 4.9,
    tags: ["classic", "reaction", "comparison"],
    description: "The classic Drake pointing at things he likes vs dislikes",
  },
  {
    id: "t2",
    name: "Distracted Boyfriend",
    category: "reaction",
    uses: 982000,
    rating: 4.8,
    tags: ["classic", "reaction", "jealousy"],
    description: "Boyfriend checking out another girl while girlfriend looks disapprovingly",
  },
  {
    id: "t3",
    name: "This is Fine",
    category: "relatable",
    uses: 872000,
    rating: 4.9,
    tags: ["relatable", "denial", "fire"],
    description: "Dog sitting in a burning room saying this is fine",
  },
  {
    id: "t4",
    name: "Surprised Pikachu",
    category: "reaction",
    uses: 760000,
    rating: 4.7,
    tags: ["reaction", "surprise", "pokemon"],
    description: "Pikachu with shocked face for unexpected outcomes",
  },
  {
    id: "t5",
    name: "Expanding Brain",
    category: "reaction",
    uses: 654000,
    rating: 4.6,
    tags: ["comparison", "intelligence", "levels"],
    description: "Progressively more enlightened brain sizes for comparing ideas",
  },
  {
    id: "t6",
    name: "Change My Mind",
    category: "relatable",
    uses: 598000,
    rating: 4.5,
    tags: ["opinion", "debate", "controversial"],
    description: "Person sitting at a table with a controversial opinion sign",
  },
  {
    id: "t7",
    name: "Two Buttons",
    category: "reaction",
    uses: 521000,
    rating: 4.8,
    tags: ["choice", "dilemma", "decision"],
    description: "Sweating person deciding between two tempting buttons",
  },
  {
    id: "t8",
    name: "Blank Nut Button",
    category: "reaction",
    uses: 487000,
    rating: 4.4,
    tags: ["action", "decision", "slap"],
    description: "Hand about to slap a button for a decisive action moment",
  },
  {
    id: "t9",
    name: "Is This a Pigeon",
    category: "reaction",
    uses: 445000,
    rating: 4.3,
    tags: ["confusion", "misidentification", "anime"],
    description: "Anime character confusing one thing for another",
  },
  {
    id: "t10",
    name: "Stonks",
    category: "work",
    uses: 412000,
    rating: 4.6,
    tags: ["money", "business", "success"],
    description: "Mannequin with upward arrow for financial success or gains",
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  const limit = parseInt(searchParams.get("limit") || "20", 10);
  const offset = parseInt(searchParams.get("offset") || "0", 10);

  let filtered = [...templates];

  if (category && category !== "all") {
    filtered = filtered.filter((t) => t.category === category);
  }

  if (search) {
    const searchLower = search.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.name.toLowerCase().includes(searchLower) ||
        t.tags.some((tag) => tag.includes(searchLower))
    );
  }

  const paginated = filtered.slice(offset, offset + limit);

  return NextResponse.json({
    success: true,
    templates: paginated,
    total: filtered.length,
    limit,
    offset,
  });
}

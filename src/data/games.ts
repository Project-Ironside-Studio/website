export type Game = {
  slug: string;
  title: string;
  genreLabel: string;
  status: "In Development";
  pitch: string;
  longDescription: string[];
  pillars: string[];
  tags: string[];
  gradient: string;
  videoUrl?: string;
  features?: { text: string; status: "In development" | "Planned" }[];
  pressKit?: boolean;
};

export const games: Game[] = [
  {
    slug: "the-landing-zone",
    title: "The Landing Zone",
    genreLabel: "Attack-and-Defend Action",
    status: "In Development",
    pitch:
      "Project Ironside's first release — an attack-and-defend action title played from a hybrid top-down / third-person perspective. A deliberately tight scope, chosen to prove out the studio's pipeline before tackling larger titles.",
    longDescription: [
      "The Landing Zone is Project Ironside's proving ground — a focused, attack-and-defend action title built to validate the studio's pipeline, tools, and Unreal Engine 5 workflow before committing to a larger production.",
      "The camera shifts between a top-down tactical view and a closer third-person perspective depending on the moment, giving players a clear read on the battlefield without losing the impact of close-quarters combat.",
      "Scope was kept deliberately tight. Rather than chase a sprawling feature list, the goal is a small, complete, well-polished experience — proof that the studio can plan a build and finish it.",
    ],
    pillars: [
      "Hybrid top-down / third-person camera that adapts to the moment",
      "Attack-and-defend core loop",
      "A tightly scoped first project, built to ship",
      "Built in Unreal Engine 5",
    ],
    tags: ["Unreal Engine 5", "Action", "Top-Down / Third-Person"],
    gradient: "linear-gradient(135deg, #2a1210 0%, #1a0d0c 45%, #09090b 100%)",
  },
  {
    slug: "baron-of-ashfall",
    title: "Baron of Ashfall",
    genreLabel: "Story-Driven Settlement RPG",
    status: "In Development",
    pitch:
      "A third-person, story-driven RPG. Exiled through a mysterious portal into the ruined settlement of Ashfall, players rebuild the town, lead its survivors, and shape the future of the realm.",
    longDescription: [
      "Baron of Ashfall is Project Ironside's flagship RPG — a third-person, story-driven game about rebuilding from nothing.",
      "Exiled through a mysterious portal into the ruined settlement of Ashfall, the player must lead its scattered survivors, restore the town, and decide what kind of leader — and what kind of realm — they want to build.",
      "It's a bigger, longer-term undertaking than The Landing Zone, and development is informed directly by the pipeline and lessons the studio takes away from that first project.",
    ],
    pillars: [
      "Third-person, story-driven RPG",
      "Settlement rebuilding and survivor leadership",
      "Player choices shape the future of the realm",
      "Built in Unreal Engine 5",
    ],
    features: [
      {
        text: "A hand-built medieval settlement to restore, expand and govern",
        status: "In development",
      },
      {
        text: "Third-person exploration: walk Ashfall's streets and meet its people",
        status: "In development",
      },
      {
        text: "Three leadership paths, Fear, Love and Shadow, with consequences that reshape your town",
        status: "Planned",
      },
      {
        text: "Advisors, townsfolk and events that react to how you rule",
        status: "Planned",
      },
      {
        text: "A main questline building to a confrontation with the Ash Wyrm",
        status: "Planned",
      },
    ],
    pressKit: true,
    tags: ["Unreal Engine 5", "RPG", "Settlement Building"],
    gradient: "linear-gradient(135deg, #171216 0%, #0f0d10 45%, #09090b 100%)",
  },
];

export function getGame(slug: string) {
  return games.find((game) => game.slug === slug);
}

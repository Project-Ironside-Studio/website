export type PressFact = { label: string; value: string };

export const pressFacts: PressFact[] = [
  { label: "Studio", value: "Project Ironside" },
  { label: "Based in", value: "New Zealand" },
  { label: "Game", value: "Baron of Ashfall" },
  {
    label: "Genre",
    value: "Story-driven medieval town management RPG",
  },
  { label: "Platform", value: "PC (Windows)" },
  { label: "Engine", value: "Unreal Engine 5" },
  { label: "Status", value: "In development" },
  { label: "Release date", value: "To be announced" },
  { label: "Steam page", value: "Coming soon" },
];

export const shortDescription =
  "Exiled by your brother the King, you inherit Ashfall, a ruined settlement on the edge of dragon-scorched lands. Rebuild the town, rule through Fear, Love or Shadow, and lead your people to survive what still sleeps beneath the ash. A story-driven medieval town management RPG.";

export const longDescription: string[] = [
  "Baron of Ashfall is a story-driven medieval town management RPG from Project Ironside, a small independent studio in New Zealand.",
  "You play the King's younger brother, exiled from court and handed Ashfall: a dying frontier settlement in the shadow of lands the dragons burned long ago. Rebuild the town, walk its streets, meet its people, and decide what kind of ruler you will be.",
  "Three ways to rule, Fear, Love and Shadow, are planned and in development. The town is meant to remember how you rule, and everything you build is preparation for the day the ash stirs.",
];

export const studioBlurb =
  "Project Ironside is a small independent game studio in New Zealand, building polished, story-driven single-player games. Its first major title is Baron of Ashfall, which is in development. We show our work as we go, bugs included.";

export type PressFeature = {
  text: string;
  status: "In development" | "Planned";
};

export const features: PressFeature[] = [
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
    text: "Resource, population and building management",
    status: "Planned",
  },
  {
    text: "Sword, shield and bow combat",
    status: "Planned",
  },
  {
    text: "A main questline building to a confrontation with the Ash Wyrm",
    status: "Planned",
  },
];

export type PressLink = { label: string; href?: string; note?: string };

export const socialLinks: PressLink[] = [
  { label: "YouTube", href: "https://www.youtube.com/@projectironside" },
  { label: "Instagram", href: "https://www.instagram.com/projectironside/" },
  { label: "X", note: "Coming soon" },
  { label: "TikTok", note: "Coming soon" },
  { label: "Bluesky", note: "Coming soon" },
  { label: "Reddit", note: "Coming soon" },
  { label: "Discord", note: "Coming soon" },
];

export const pressEmail = "contact@projectironside.com";

export const logoFiles = [
  {
    label: "Logo with name (lockup)",
    file: "/press/project-ironside-lockup.png",
    width: 1942,
    height: 809,
  },
  {
    label: "Logo mark",
    file: "/press/project-ironside-mark.png",
    width: 526,
    height: 526,
  },
];

export const logoPackUrl = "/press/project-ironside-logo-pack.zip";

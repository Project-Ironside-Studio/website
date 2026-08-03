export type NewsPost = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  body: string[];
};

export const newsPosts: NewsPost[] = [
  {
    slug: "welcome-to-project-ironside",
    title: "Welcome to Project Ironside",
    date: "2026-07-20",
    category: "Studio News",
    excerpt:
      "An introduction to the studio, our mission, and the two games we're building toward.",
    body: [
      "Project Ironside is an independent studio built around a simple idea: make polished, story-driven single-player games, and finish what we start.",
      "We're currently building two projects. The Landing Zone is a tightly scoped, attack-and-defend action title — our first release, and a deliberate proving ground for the studio's pipeline. Baron of Ashfall is the larger story-driven RPG we're building toward, informed by everything we learn shipping The Landing Zone first.",
      "This page will be where we post updates as both projects move forward. Thanks for stopping by.",
    ],
  },
  {
    slug: "why-we-started-with-the-landing-zone",
    title: "Why We Started With The Landing Zone",
    date: "2026-06-15",
    category: "Dev Log",
    excerpt:
      "Baron of Ashfall is the bigger vision, but we chose to build something smaller first — here's why.",
    body: [
      "It would have been easy to jump straight into Baron of Ashfall — it's the game we're most excited about. Instead, we chose to build The Landing Zone first.",
      "A new studio's first project is really a test of its pipeline: art, engineering, and production working together under real constraints. Rather than learn those lessons on our biggest and most ambitious game, we wanted to learn them on something smaller — a tightly scoped, attack-and-defend action title we could realistically finish.",
      "Every tool, workflow, and process we get right on The Landing Zone carries forward into Baron of Ashfall. That's the whole point of starting small.",
    ],
  },
  {
    slug: "building-our-pipeline-in-unreal-engine-5",
    title: "Building Our Pipeline in Unreal Engine 5",
    date: "2026-05-01",
    category: "Dev Log",
    excerpt:
      "A look at why we chose Unreal Engine 5 and how we're setting up our production pipeline around it.",
    body: [
      "Both of our current projects are built in Unreal Engine 5. It gives us a mature toolset for the systems both games need — from combat and camera work on The Landing Zone to the settlement-building systems planned for Baron of Ashfall.",
      "Right now, most of our internal work is pipeline: source control conventions, asset naming, build automation, and the unglamorous groundwork that makes the rest of development faster later. It's not the most exciting thing to write about, but it's the foundation everything else gets built on.",
    ],
  },
];

export function getNewsPost(slug: string) {
  return newsPosts.find((post) => post.slug === slug);
}

export function getSortedNewsPosts() {
  return [...newsPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

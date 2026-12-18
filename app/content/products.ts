import { motionRelayRoutes } from "./motion-relay.ts";

export type ProductStatus =
  | "Free to Play"
  | "Beta"
  | "Active development"
  | "Development preview"
  | "In development";

export type ProductFeature = {
  title: string;
  detail: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  headline?: string;
  tagline?: string;
  status: ProductStatus;
  category: string;
  summary: string;
  description: string[];
  image?: { src: string; alt: string; width: number; height: number };
  platforms: string[];
  githubUrl?: string;
  docsUrl?: string;
  downloadUrl?: string;
  productUrl: string;
  detailLinks?: { title: string; url: string }[];
  openSource: boolean;
  sourceAvailable?: boolean;
  featured: boolean;
  featureHeading: string;
  features: ProductFeature[];
  availabilityNote?: string;
  namingNote?: string;
  setup?: { title: string; notes: string[] };
  privacy?: string[];
  support?: string;
  downloadExperience?: "motion-relay";
  screenshots?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
  }[];
  releaseNotes?: { title: string; url: string }[];
  relatedArticles?: { title: string; url: string }[];
};

export const motionRelayName = "Motion Relay";

export const productsMetadata = {
  title: "Data Products, Apps & Developer Tools | Netherwood",
  description:
    "Apps, database tools and data connections from Netherwood Data Partners. Explore Motion Relay, Assistant Trainer and QueryVault.",
};

export const products: Product[] = [
  {
    id: "assistant-trainer",
    slug: "assistant-trainer",
    name: "Assistant Trainer",
    shortName: "Assistant Trainer",
    status: "Beta",
    category: "Thoroughbred barn management",
    image: { src: "/images/products/trainer.webp", width: 640, height: 640, alt: "Assistant Trainer app icon" },
    downloadUrl: "https://testflight.apple.com/join/JyS9Qhpy",
    summary: "Track a horse’s workouts, care, and paperwork in one barn record.",
    description: [
      "Use the barn board to see what is due across your horses. Open a horse’s record to review its workout history, care notes, and paperwork."
    ],
    platforms: ["iPhone beta", "Web pilot"],
    productUrl: "/products/assistant-trainer/",
    detailLinks: [
      { title: "Web pilot sign-in", url: "https://assistant-trainer.netherwooddatapartners.com/" },
      { title: "App support", url: "/assistant-trainer/support.html" },
      { title: "Privacy notice", url: "/assistant-trainer/privacy.html" }
    ],
    openSource: false,
    featured: false,
    screenshots: [
      { src: "/images/products/trainer-barn.png", width: 786, height: 1704, alt: "My Barn menu with Horses above Barn tasks", caption: "1. Open Barn and choose Horses to see the horses in your barn." },
      { src: "/images/products/trainer-horse.png", width: 786, height: 1704, alt: "Copper Lantern’s profile with the Care & workouts option", caption: "2. Select a horse. On Copper Lantern’s profile, open Care & workouts." },
      { src: "/images/products/trainer-care.png", width: 786, height: 1704, alt: "Care actions for Copper Lantern, including Schedule farrier", caption: "3. Choose Schedule farrier to plan a visit. This sample barn already has a visit scheduled for today." },
      { src: "/images/products/trainer-calendar.png", width: 786, height: 1704, alt: "Calendar filtered to Today and Copper Lantern, showing a farrier visit", caption: "4. Open Calendar, set View to Today and select Copper Lantern under Horse. Tap the farrier visit to see its details." }
    ],
    featureHeading: "Working with a horse’s record",
    features: [
      {
        title: "Care and paperwork",
        detail: "Schedule a farrier visit, record a concern, or attach paperwork to a horse’s history."
      },
      {
        title: "Barn reports",
        detail: "Print a report for one horse or for the whole barn."
      }
    ],
    availabilityNote: "On your iPhone, install Apple’s TestFlight app and open the beta link to join. The app is not yet on the App Store. The web pilot requires an approved account.",
    support: "For help with a barn record or printed report, include your app version and the steps you took."
  },
  {
    id: "queryvault",
    slug: "queryvault",
    name: "QueryVault",
    shortName: "QueryVault",
    status: "Active development",
    category: "Database engineering tool",
    summary: "Preserve selected SQL Server Query Store baselines across retention cleanup and database refreshes, then compare workload performance over time.",
    description: [
      "When a load-test database is refreshed or Query Store history is removed, an important performance baseline can disappear. QueryVault archives selected completed Query Store periods before that happens, preserving evidence for later investigation.",
      "Compare archived windows before and after release cycles, indexing changes, or a quarter-long technical-debt initiative. Runtime statistics, execution plans, logical reads and waits remain available through a stable reporting contract and Grafana dashboards. Validate the source and deployment outside business-critical environments before use."
    ],
    platforms: [
      "SQL Server",
      "SQL Server Agent (optional)",
      "PowerShell"
    ],
    githubUrl: "https://github.com/stevewittek/Databases",
    downloadUrl: "https://codeload.github.com/stevewittek/Databases/zip/refs/heads/master",
    docsUrl: "https://github.com/stevewittek/Databases/blob/master/README.md",
    productUrl: "/products/queryvault/",
    openSource: false,
    sourceAvailable: true,
    featured: true,
    featureHeading: "What the project covers",
    features: [
      {
        title: "Historical Query Store archive",
        detail: "Captures completed Query Store intervals into a separate SQL Server archive, retaining selected performance baselines beyond the source database's retention window."
      },
      {
        title: "Retention controls",
        detail: "Tracks archive periods and retention, protects important baseline runs, and enables RunID-aware maintenance."
      }
    ],
    availabilityNote: "The ZIP contains the source files in the public Databases repository. Review the README before running any scripts. The current archive workflow targets databases on the same SQL Server instance. No packaged download or supported production release is advertised, and no open-source license has been selected.",
    support: "Contact me about QueryVault or a SQL Server question."
  },
  {
    id: "index-maintenance-visualizer",
    slug: "sql-server-index-maintenance-visualizer",
    name: "PageMover",
    shortName: "PageMover",
    status: "Development preview",
    category: "SQL Server utility",
    summary: "Inspect SQL Server indexes and heaps, review maintenance SQL, and compare measured results.",
    description: [
      "PageMover is a Windows development preview with an interface inspired by the classic disk defragmenter. It makes index statistics and proposed maintenance easier to inspect."
    ],
    platforms: [
      "Windows",
      "SQL Server"
    ],
    productUrl: "/products/sql-server-index-maintenance-visualizer/",
    openSource: false,
    featured: false,
    featureHeading: "Development direction",
    features: [
      {
        title: "Visual fragmentation overview",
        detail: "Inspect index and heap statistics, with optional physical-page views and a synthetic demonstration mode."
      },
      {
        title: "Review before maintenance",
        detail: "Review the SQL plan before enabling maintenance and inspect measured before-and-after results."
      }
    ],
    availabilityNote: "Development preview. There is no public repository, release date or download listed at this time.",
    support: "Contact me with questions about the preview."
  },
  {
    id: "garmin-ai-connector",
    slug: "garmin-ai-connector",
    name: "Motion Relay",
    shortName: "Motion Relay",
    headline: "Your Garmin metrics. Relayed live.",
    tagline: "Same watch. A whole new view.",
    status: "Beta",
    category: "Live workout metrics",
    summary: "Bring your live Garmin readings right to your phone and Lock Screen. Choose the metrics you want to see and talk with ChatGPT about your workout as it happens.",
    description: [
      "Keep your live metrics in view without the wrist check. Use app Home for a quick glance, explore your readings in Metrics, and choose the information you want within reach.",
      "Personalize your iPhone Lock Screen and Dynamic Island, or keep your workout in view through Android’s ongoing notification. Garmin records the activity while Motion Relay brings the readings to your phone.",
      "Connect your ChatGPT account to ask about your workout in a voice conversation. Account connection and sharing are separate choices you control."
    ],
    platforms: ["Garmin Connect IQ", "iPhone companion", "Android companion"],
    productUrl: "/products/garmin-ai-connector/",
    openSource: false,
    featured: true,
    featureHeading: "Your readings, where you need them.",
    downloadExperience: "motion-relay",
    image: {
      src: "/images/products/motion-relay.webp",
      alt: "Motion Relay. Live Garmin telemetry for the assistants you already use.",
      width: 1024,
      height: 500
    },
    features: [
      {
        title: "Your workout on app Home",
        detail: "See workout time, distance, heart rate and activity-specific readings. Choose the information and order that suit your run, ride or training session."
      },
      {
        title: "iPhone Lock Screen and Dynamic Island",
        detail: "Choose your Lock Screen readings, personalize the Dynamic Island regions, and switch between Compact and Large workout displays."
      },
      {
        title: "Android workout notification",
        detail: "Keep selected readings in an ongoing workout notification. Expand it for more detail, or tap to return to app Home."
      }
    ],
    releaseNotes: [
      { title: "Setup and everyday use", url: motionRelayRoutes.setup },
      { title: "Watch, phone and workout compatibility", url: motionRelayRoutes.compatibility },
      { title: "Updates and known issues", url: motionRelayRoutes.updates }
    ],
    privacy: [
      "The current product direction is not to sell personal Garmin, running, health, fitness or activity data and not to use that data for targeted advertising.",
      "Read the Motion Relay privacy notice for account, workout, optional sharing, storage, retention and deletion information."
    ],
    support: "For help, describe your watch, phone and the problem. Leave out private data and credentials."
  }
];

export const listedProducts = products.filter(product => product.id !== "index-maintenance-visualizer");

export const whiteMuleProduct: Product = {
  id: "white-mule", slug: "white-mule", name: "The White Mule Outfit", shortName: "The White Mule Outfit",
  status: "Free to Play", category: "Trading strategy",
  summary: "Newark, 1927. You have an old truck and 35 days to pay off a debt. Read the paper, pick your cargo and decide where to sell it.",
  description: [], platforms: ["Single player", "Reddit Game"],
  productUrl: "https://www.reddit.com/r/WhiteMuleOutfit/comments/1xp41a9/the_white_mule_outfit/",
  image: { src: "/images/products/white-mule.webp", width: 960, height: 541, alt: "Roadside artwork from The White Mule Outfit" },
  openSource: false, featured: false, featureHeading: "How to play", features: [],
};

export const featuredProducts = products.filter((product) => product.featured);

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

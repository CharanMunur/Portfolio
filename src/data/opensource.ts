export type Contribution = {
  id: string;
  title: string;
  description: string;
  link: string;
  status: "Merged" | "Open" | "Closed";
  date: string;
};

export type OpenSourceProject = {
  name: string;
  slug: string;
  logoLight: string;
  logoDark: string;
  link: string;
  description: string;
  prs: Contribution[];
  issues: Contribution[];
};

export const openSourceProjects: OpenSourceProject[] = [
  {
    name: "Rare UI",
    slug: "rare-ui",
    logoLight: "/images/opensource/rareui.svg",
    logoDark: "/images/opensource/rareui.svg",
    link: "https://github.com/swamimalode07/rare-ui",
    description: "A collection of animated React components and interactions.",
    prs: [
      {
        id: "91",
        title: "fix: align model picker trigger and options",
        description: "Aligns the model picker trigger and options so the logo and text stay in place when opening and closing.",
        link: "https://github.com/swamimalode07/rare-ui/pull/91",
        status: "Open",
        date: "Nov 2026",
      },
    ],
    issues: [],
  },
  {
    name: "Bruno",
    slug: "bruno",
    logoLight: "/images/opensource/bruno.svg",
    logoDark: "/images/opensource/bruno.svg",
    link: "https://github.com/usebruno/bruno",
    description: "An open-source, lightweight API client for testing & exploring APIs.",
    prs: [
      {
        id: "9295",
        title: "fix(app): restore Ctrl+Y for Redo and consolidate fold toggle into Ctrl+I",
        description: "Restored Ctrl+Y shortcut for Redo in CodeEditor components and consolidated document fold toggle into Ctrl+I across the app.",
        link: "https://github.com/usebruno/bruno/pull/9295",
        status: "Open",
        date: "Sep 2026",
      },
    ],
    issues: [],
  },
  {
    name: "Excalidraw",
    slug: "excalidraw",
    logoLight: "/images/opensource/excalidraw.webp",
    logoDark: "/images/opensource/excalidraw.webp",
    link: "https://github.com/excalidraw/excalidraw",
    description: "A virtual collaborative whiteboard tool for sketching hand-drawn diagrams.",
    prs: [
      {
        id: "12105",
        title: "fix(editor): preserve loop detection for scaled linear elements",
        description: "Preserved loop detection for linear elements when scaling by maintaining endpoint threshold checks.",
        link: "https://github.com/excalidraw/excalidraw/pull/12105",
        status: "Open",
        date: "Sep 2026",
      },
      {
        id: "11734",
        title: "fix: add tooltips to sidebar header icons",
        description: "Added tooltips to icon-only buttons in the sidebar header for better discoverability.",
        link: "https://github.com/excalidraw/excalidraw/pull/11734",
        status: "Open",
        date: "Jul 2026",
      }
    ],
    issues: [
      {
        id: "11731",
        title: "Library sidebar icons missing tooltips",
        description: "Missing tooltips on library sidebar icons.",
        link: "https://github.com/excalidraw/excalidraw/issues/11731",
        status: "Open",
        date: "Jul 2026",
      },
      {
        id: "11730",
        title: "Language dropdown uses native browser select styling",
        description: "Language selector used native browser styling instead of custom menu components.",
        link: "https://github.com/excalidraw/excalidraw/issues/11730",
        status: "Open",
        date: "Jul 2026",
      },
    ],
  },
  {
    name: "Vengeance UI",
    slug: "vengeanceui",
    logoLight: "/images/opensource/vengeance-light.svg",
    logoDark: "/images/opensource/vengeance-dark.svg",
    link: "https://github.com/Ashutoshx7/VengeanceUI",
    description: "A modern React UI library with animated components for stunning landing pages.",
    prs: [
      {
        id: "86",
        title: "fix(docs): enhance codeblock syntax highlighting, navbar responsiveness, and docs tabs",
        description: "Enhanced codeblock syntax highlighting, navbar responsiveness, and docs tabs.",
        link: "https://github.com/Ashutoshx7/VengeanceUI/pull/86",
        status: "Merged",
        date: "Sep 2026",
      },
      {
        id: "69",
        title: "feat(docs): unify and redesign codeblock UI with dual-theme support",
        description: "Unifies CodeBlock design and resolves Next.js development crashes.",
        link: "https://github.com/Ashutoshx7/VengeanceUI/pull/69",
        status: "Merged",
        date: "Aug 2026",
      }
    ],
    issues: [],
  },
  {
    name: "Reicon",
    slug: "reicon",
    logoLight: "/images/opensource/reicon.svg",
    logoDark: "/images/opensource/reicon.svg",
    link: "https://github.com/dqev/reicon",
    description: "A meticulously crafted open-source SVG icon library for modern web apps.",
    prs: [
      {
        id: "95",
        title: "fix(docs): keep sidebars fixed and responsive",
        description: "Keeps documentation sidebars fixed and scrollable while preserving responsive space for the article.",
        link: "https://github.com/dqev/reicon/pull/95",
        status: "Open",
        date: "Nov 2026",
      },
      {
        id: "67",
        title: "docs: add syntax highlighting to mcp server code blocks",
        description: "Adds manual JSX syntax highlighting to the plain-text code blocks in the MCP Server documentation.",
        link: "https://github.com/dqev/reicon/pull/67",
        status: "Merged",
        date: "Aug 2026",
      },
      {
        id: "66",
        title: "fix: correct logo download filenames and use cdn proxy for svg",
        description: "Fixes the SVG download blocked by CORS and corrects download filenames.",
        link: "https://github.com/dqev/reicon/pull/66",
        status: "Merged",
        date: "Aug 2026",
      },
      {
        id: "63",
        title: "docs: add syntax highlighting to troubleshooting code blocks",
        description: "Added JSX highlighting markup to troubleshooting code snippets.",
        link: "https://github.com/dqev/reicon/pull/63",
        status: "Merged",
        date: "Aug 2026",
      },
      {
        id: "62",
        title: "fix: include answers in FAQ markdown export and LLM chat",
        description: "Fixed FAQ markdown export omitting JSX-based answers.",
        link: "https://github.com/dqev/reicon/pull/62",
        status: "Merged",
        date: "Aug 2026",
      },
      {
        id: "61",
        title: "chore: fix Header smoke test duplicate link resolution",
        description: "Fixed smoke test failing due to duplicate link resolution.",
        link: "https://github.com/dqev/reicon/pull/61",
        status: "Merged",
        date: "Aug 2026",
      },
      {
        id: "59",
        title: "fix: resolve CORS issue on illustration",
        description: "Resolved CORS error blocking PNG/SVG downloads.",
        link: "https://github.com/dqev/reicon/pull/59",
        status: "Merged",
        date: "Aug 2026",
      },
    ],
    issues: [
      {
        id: "57",
        title: "Illustration code snippet block isn't scrollable",
        description: "Illustration code preview box clipped overflowing content.",
        link: "https://github.com/dqev/reicon/issues/57",
        status: "Closed",
        date: "Aug 2026",
      }
    ],
  },
];


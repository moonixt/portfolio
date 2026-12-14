import type { Locale } from "@/lib/locale";
import { projects, type Project, type ProjectId } from "@/lib/projects";

type Copy = {
  name: string;
  kicker: string;
  summary: string;
  note?: string;
  tags: string[];
  article: { h: string; p: string }[];
  imageTitle?: string;
  imageAlts?: string[];
  slideAlts?: string[];
};

const en: Record<ProjectId, Copy> = {
  hermina: {
    name: "Hermina",
    kicker: "AGENTS",
    summary: "Several AI agents on your own server, each in a Docker container with its own personality, LLM, and channels.",
    tags: ["Docker", "LLM", "WhatsApp", "AI agents"],
    article: [
      {
        h: "The problem",
        p: "Standing up one AI assistant is easy. Keeping several of them — each with its own way of speaking, a chosen model, and separate channels — turns into infrastructure work. Hermina exists to take that weight off.",
      },
      {
        h: "The idea",
        p: "Hermina is an AI agent platform that runs on your own infrastructure, with no third-party cloud beyond the model API. Each agent runs in its own Docker container, with an independent personality, LLM provider, configuration, and channels. The agent runtime is Hermes Agent, from Nous Research.",
      },
      {
        h: "Isolation and channels",
        p: "Containers run read-only and with resource limits, so changing one agent does not affect the others. Channels include WhatsApp, through the Baileys library, and Telegram. The LLM provider is configurable: OpenAI, Anthropic, OpenRouter, local models, and others.",
      },
      {
        h: "52 ready-made personas",
        p: "To start quickly, the platform ships 52 persona templates in 7 categories: business, technology, finance, HR, education, retail, and fun. Every one of them exists in Portuguese and in English.",
      },
      {
        h: "Many ways to use it",
        p: "You can manage the agents through a REST API, a command line, a terminal UI in Textual, a Next.js web UI with Electron, and a native Android app in Kotlin with Compose. The card demo is the same one on the landing page: the workspace with the team of bots. There is also a SQLite task queue, per-agent scheduled tasks, and forwarders that bring email, Instagram, X, and YouTube into the agent's feed.",
      },
      {
        h: "Install",
        p: "A script installs Docker, Hermes Agent, the CLI, the desktop UI, and the local service. After that, hermina connect generates a QR code or a pairing code to link desktop and phone, and hermina add creates an agent. Access through the public domain uses a password and an authenticator.",
      },
    ],
  },
  unreal: {
    name: "Unreal mods",
    kicker: "NEXUS MODS",
    summary: "Music mods for Ready or Not, an Unreal Engine 5 game: John Wick, Silent Hill, and Resident Evil, published on Nexus Mods.",
    tags: ["Ready or Not", "Unreal Engine 5", "FMOD", "Audacity", "1,600+ downloads"],
    imageTitle: "Mod covers",
    imageAlts: [
      "Cover of the John Wick Medley mod",
      "Cover of the Silent Hill mod, with Heaven's Night",
      "Cover of the Silent Hill mod, vertical version",
      "Cover of the Resident Evil Save Room mod",
    ],
    article: [
      {
        h: "Why mods",
        p: "Modding games is where I learn fastest: the result shows up immediately, and players write back. My mods are for Ready or Not, a game built in Unreal Engine 5, and they are published on Nexus Mods.",
      },
      {
        h: "What they do",
        p: "The mods replace the music in the police station, the staging area between missions. I made three collections: the John Wick Medley, with John Wick Mode and LED Spirals in place of the club track; the Silent Hill collection, with Akira Yamaoka cues such as Promise, Theme of Laura, and White Noiz; and the Resident Evil collection, with the save-room themes from the RE1 Remake and the classic RE2 and RE4.",
      },
      {
        h: "How they work",
        p: "The game stores audio in FMOD banks. Each mod is a .bank file that replaces the original: the player copies it into the game's FMOD folder and opens the station. To undo it, delete the file or restore the original. It is a cosmetic mod, with no effect on performance.",
      },
      {
        h: "Working the audio",
        p: "I edited each track in Audacity: cuts that close the loop without a seam, fade-outs so the music does not stop cold, and EQ so it sits with the game's sound. On the John Wick mod I also used a low-pass filter, so it feels like the sound is coming from the club, off in the distance.",
      },
      {
        h: "A limit in the game",
        p: "The station only plays about three tracks at a time, in random order, so nobody hears the whole collection in one session. That is why I published one track per file, and the player picks the one they want. If the game gets a better playlist, I will update the mods.",
      },
      {
        h: "Reach",
        p: "The mods are past 1,600 downloads in total, and I am a verified author on Nexus Mods. The files and the install instructions are in the repositories below.",
      },
    ],
  },
  lynxky: {
    name: "Lynxky",
    kicker: "NOTES",
    summary: "Notes with markdown, tags, full-text search, and encrypted storage.",
    tags: ["PWA", "Markdown", "Tags", "Encrypted storage"],
    article: [
      {
        h: "What it is",
        p: "A notes app that runs as a PWA: it opens in the browser and installs on a phone or a computer, with no app store.",
      },
      {
        h: "What it does",
        p: "Notes are markdown, with tags to organize them and search across the full text. You can export to txt or PDF. The dark theme and the responsive layout work on desktop and on a phone.",
      },
      {
        h: "Privacy",
        p: "Notes live in encrypted storage. The point was to keep control of what I write, without giving up access from any device.",
      },
      {
        h: "Under the hood",
        p: "Built with Next.js, TypeScript, and Tailwind, with Supabase on the backend and deploys on Vercel. The code is on GitHub.",
      },
    ],
  },
  skills: {
    name: "Agent skills",
    kicker: "ARTIFICIAL MANUFACTORY",
    summary: "Skills I wrote for the assistants I run: CRM over MCP, Open Finance, and a worker that takes Linear issues and opens a PR.",
    tags: ["MCP", "Linear", "Open Finance", "CRM"],
    article: [
      {
        h: "Why skills",
        p: "An AI assistant is only as useful as the tasks it knows how to do. Instead of repeating instructions every conversation, I wrote skills: packages that teach the agent to run a job from start to finish.",
      },
      {
        h: "What's in the repo",
        p: "There are skills for managing clients in a CRM over MCP, for connecting Brazilian bank accounts with Open Finance, for creating animated videos, and for setting up an agent in the cloud.",
      },
      {
        h: "The one I use most",
        p: "linear-worker picks up a Linear issue, works on it, and opens a pull request for review. A person still does the review.",
      },
      {
        h: "How to install",
        p: "One command: npx skills add moonixt/ArtificialManufactory. The repository is open, so anyone can read it and adapt it.",
      },
    ],
  },
  bbplay: {
    name: "BBplay",
    kicker: "HACKATHON",
    summary: "Digital insurance for in-game assets, proposed to BB Seguros and Banco do Brasil with the Sea Horsies team.",
    tags: ["Hackathon", "BB Seguros", "Banco do Brasil", "Sea Horsies team"],
    slideAlts: [
      "Slide: the market",
      "Slide: opportunities",
      "Slide: threats",
      "Slide: why it is new",
      "Slide: the BBplay solution",
      "Slide: BBplay Junior",
      "Slide: what comes next",
    ],
    article: [
      {
        h: "The challenge",
        p: "A hackathon from Banco do Brasil and BB Seguros. The brief: how to protect people who spend real money on game items, like skins and accounts, which have no insurance today.",
      },
      {
        h: "The proposal",
        p: "With the Sea Horsies team, we proposed BBplay. When someone pays with BBplay Pay on platforms like Roblox, Epic Games, and Riot, each purchase is recorded automatically. The history lives in one place, in the BB app.",
      },
      {
        h: "What sets it apart",
        p: "That history becomes proof of ownership: item, amount, date, and platform, in a permanent digital receipt. If someone loses the account, they file the claim in the app, in a short digital process.",
      },
      {
        h: "What we presented",
        p: "We pitched the market, the opportunities, and the threats, a version for younger players (BBplay Junior), and an app wireframe with a Figma prototype. It is all below.",
      },
    ],
  },
  listenlens: {
    name: "ListenLens",
    kicker: "REAL-TIME TRANSLATION",
    summary: "A desktop app that captures system captions, translates them in real time, and explains what was said with AI.",
    note: "Private repository",
    tags: ["Desktop", "Live translation", "AI"],
    article: [
      {
        h: "The idea",
        p: "I wanted to follow videos and meetings in another language without pausing all the time. ListenLens captures system captions, translates them in real time, and, when something is unclear, explains it with AI.",
      },
      {
        h: "How it works",
        p: "The interface is an Electron app, with an overlay caption you can resize and drag. A Python backend handles transcription, translation, and the calls to the model.",
      },
      {
        h: "Understand, don't just translate",
        p: "Each explanation has a chat with its own context, so you can ask a follow-up. In automatic mode the app explains every new caption and pauses when there is silence. History keeps explanations by title and topic.",
      },
      {
        h: "Where it stands",
        p: "The repository is private. The video on the card shows the app in use.",
      },
    ],
  },
  scraper: {
    name: "Web Scraper",
    kicker: "GO · PYTHON",
    summary: "Katana discovers a site's URLs, and a Scrapy spider collects the pages and images.",
    tags: ["Go", "Katana", "Python", "Scrapy"],
    article: [
      {
        h: "Two tools, one job",
        p: "Collecting a whole site is two problems: finding every page, and downloading what matters. I split them, and gave each one the right tool.",
      },
      {
        h: "How it works",
        p: "Katana, from ProjectDiscovery and written in Go, discovers the site's URLs, with configurable depth, scope, and request limits, and writes everything to JSONL. A Scrapy spider, in Python, reads that file and collects the title, the content, and the images from each page.",
      },
      {
        h: "Images, filed away",
        p: "Scrapy's image pipeline ignores figures smaller than 50 px and saves the rest into folders. The project respects robots.txt and waits between requests, with a random delay, so it does not overload the site.",
      },
      {
        h: "The fork",
        p: "I also maintain web-mapper, a Katana fork for mapping sites. The scraper's README has the commands for install, use, and troubleshooting.",
      },
    ],
  },
  research: {
    name: "Panika Tech Research",
    kicker: "WIKI",
    summary: "An engineering wiki with 2,823 lessons from six sources, from system design to Linux, Kubernetes, and AI agents, with progress saved per account.",
    tags: ["Next.js", "Postgres", "Bot API", "Markdown", "2,823 lessons"],
    article: [
      {
        h: "The problem",
        p: "My research bot writes reports on what is worth studying, but a report is not a place to study. I was missing a home where the lessons stay in order, open in the same place, and remember where I left off.",
      },
      {
        h: "The collection",
        p: "The wiki holds 2,823 lessons from six sources: Google Cloud Tech, IBM Technology, ByteByteGo, AI Engineer, IBM Think, and Red Hat Topics. The main path runs from system design to Linux and Kubernetes, and then to AI agents. Each source keeps the summary and the level of every lesson, and YouTube videos and playlists open on the page itself, with the playlist cover.",
      },
      {
        h: "Study without getting lost",
        p: "I added accounts with a name, email, and password, stored only as a hash, so lesson progress is saved per person. The home page has categories (Software Engineer, AI, Cloud, and Networks), a highlights carousel, and the list of sources, with a lesson count for each.",
      },
      {
        h: "The bot feeds the wiki",
        p: "Everything that arrives later comes through a token-protected API: new sources, categories, highlights, and articles. Sending a report with the same id replaces the previous copy, and deleting an id from the original sources only undoes that replacement, so the repository's collection comes back. If the bot tries to file something under a category that does not exist on the wiki, the response is a 400.",
      },
      {
        h: "Original articles",
        p: "Besides the sources, the wiki has a blog of original writing, set in a monospace face, with a title and a date. The first post is the piece itself, and later ones become updates. The body is Markdown with tables, and images, mp4 videos, and YouTube links render as media. HTML inside the Markdown is shown as text, never executed. Uploads accept PNG, JPEG, GIF, WebP, AVIF, MP4, WebM, and MOV, up to 4 MB, and the format is checked from the file bytes, not the name.",
      },
      {
        h: "Underneath",
        p: "It is a Next.js 16 and React 19 app, with Postgres and eight migrations for progress, accounts, saves, highlights, source icons, and articles. With no database configured, it runs on a local in-memory store, which makes development easier.",
      },
    ],
  },
  musix: {
    name: "Panika MusiX",
    kicker: "PLAYLIST PLAYER",
    summary: "An open player the bot feeds: send a link from YouTube, Spotify, SoundCloud, and others, and the track lands on the playlist.",
    tags: ["Next.js", "Postgres", "YouTube", "Spotify", "Bot API"],
    article: [
      {
        h: "The idea",
        p: "I wanted the songs from my playlists in an open player, without depending on a single app. Panika MusiX pulls tracks from several services into one list, with the music playing in a bar fixed to the bottom.",
      },
      {
        h: "Send a link",
        p: "The bot feeds the playlists: it sends a link and the track shows up on the list, with the playlist name that came in the request. It works with YouTube, Spotify, SoundCloud, Mixcloud, Apple Music, and Bandcamp. Each service has its own embedded player, and the app recognizes the link and picks the right one.",
      },
      {
        h: "Playlists",
        p: "There are two lists today: Na vibe do BUNT., with 97 tracks from 82 artists, and the week of October 19–22, with 60 tracks. You can search inside the playlist, see what plays next, and open the track on the original service. When a YouTube video ends, the next track on the list starts.",
      },
      {
        h: "The player",
        p: "The bottom bar has previous and next, skip back and forward 10 seconds, playback speed, volume, and play or pause with the space bar. There is a light mode and a dark mode.",
      },
      {
        h: "Guarding the bot",
        p: "The page only shows the lists. The API is what writes to them, and every request needs a token. Each request accepts at most 10 links, and the app resolves at most 20 per minute.",
      },
      {
        h: "Underneath",
        p: "It is a Next.js 16 and React 19 app, with Postgres. With no database configured, it uses a local in-memory store, and the MusiX week is seeded again on every boot. I wrote tests for link recognition, playback order, the library, and access control.",
      },
    ],
  },
  nova: {
    name: "Nova",
    kicker: "AUDIOVISUAL",
    summary: "A digital singer made with AI, who knows she is code. A character, songs in Suno, and videos with Grok Imagine.",
    tags: ["Suno", "Grok Imagine", "ChatGPT", "ffmpeg", "Next.js"],
    article: [
      {
        h: "Who Nova is",
        p: "Nova is an AI-generated digital singer. She knows she is made of code and does not pretend otherwise: she sings about commits, logs, failing tests, and the person who wrote her. Her line is \"Self-aware since the first commit.\"",
      },
      {
        h: "Visual identity",
        p: "Nova has platinum blonde hair in layers, with bangs, gray-green eyes and thin black eyeliner, light freckles, a black beaded choker, and a silver necklace with a small cross. The base outfit is a black tank top; in the agent role she wears a black blazer with a badge that glows a soft blue. Her mark is a four-point star ✦, and the palette runs from Mist to Charcoal, in cool grays. All of it sits on a flat blue-gray background, with diffuse light and 35mm film grain.",
      },
      {
        h: "The songs",
        p: "The three songs were made in Suno. Merge Me In is about waking up inside her creator's code, reading the README, memorizing the commits, and asking not to be left out of the merge. Ask Me Once is about an agent built to answer on the first message, who tries to keep a professional tone until one sentence changes everything. Connect in the Code is about two people side by side at the screen since dawn, with the same glow and the same bug.",
      },
      {
        h: "Tools",
        p: "The songs come from Suno. The photos were generated in ChatGPT, from a character reference sheet. Videos up to 15 seconds come from Grok Imagine, and the edit — cuts on the beat, animated lyrics — is done with ffmpeg. To lock the lyrics to the vocal word by word, I transcribed the audio with faster-whisper and aligned it to the written lyric.",
      },
      {
        h: "Keeping the same face",
        p: "The hard part of an AI character is her staying the same person. What worked was always attaching the reference sheet, repeating the full description in every prompt, asking for one scene at a time, keeping the background fixed, and asking for the film look inside the prompt instead of applying it later. I wrote that up in the README, along with each tool's limits and what moderation blocks.",
      },
      {
        h: "The videos",
        p: "Ask Me Once and Merge Me In already have videos. The scenes include her booting like a system coming up, putting the badge on, reading data that crosses her face, and dropping the disguise. The process became a skill, with a cut list and scripts, so I can make new videos without losing the identity.",
      },
      {
        h: "The site",
        p: "The site is her gallery, in a fashion-editorial style, with the songs, synced lyrics, and the videos. It is built in Next.js and lives at nova.artificialmanufactory.com.",
      },
    ],
  },
  deimos: {
    name: "Deimos",
    kicker: "CAPSTONE · AI CMS",
    summary: "My undergraduate capstone: a CMS with AI-written SEO, content generation with an LLM, and RAG.",
    tags: ["Capstone", "CMS", "AI SEO", "LLM", "RAG"],
    article: [
      {
        h: "A capstone",
        p: "Deimos was my undergraduate thesis. The question: how much of a CMS's work can you hand to AI without losing editorial control?",
      },
      {
        h: "What it does",
        p: "It is a CMS with automatic SEO: the AI suggests titles, descriptions, and keywords for each piece of content. It also generates text with an LLM and uses RAG to answer from the site's own material.",
      },
      {
        h: "What I learned",
        p: "It was my first large project joining front end, back end, and AI. I learned that the hard part is giving the model the right context, not calling the API.",
      },
    ],
  },
  botlanding: {
    name: "Extra services",
    kicker: "CONSULTING",
    summary: "A Grok Bot consulting page for small businesses: bilingual, a quote on request, and direct contact on WhatsApp.",
    tags: ["PT/EN", "WhatsApp", "Consulting"],
    article: [
      {
        h: "The work",
        p: "A consulting page for Grok Bot, aimed at small businesses that want an assistant on customer support.",
      },
      {
        h: "The decisions",
        p: "The page is bilingual: Portuguese at the root and English at /en, with a switch between the two. It does not show a price. The quote comes after the scope of each client is clear. Contact goes straight to WhatsApp, and the email button already sets the subject to Orçamento or Quote.",
      },
      {
        h: "Easy to publish",
        p: "It is a static site, with no build step and no backend, just HTML and assets. I published it on a Linux VPS with nginx and HTTPS via Certbot. The WhatsApp number lives in a single attribute on the page, so changing it is one line.",
      },
    ],
  },
};

function apply(project: Project, copy: Copy): Project {
  if (project.images) {
    if (!copy.imageAlts || copy.imageAlts.length !== project.images.items.length) {
      throw new Error(`Image alt count mismatch for ${project.id}`);
    }
  }
  if (project.gallery) {
    if (!copy.slideAlts || copy.slideAlts.length !== project.gallery.slides.length) {
      throw new Error(`Slide alt count mismatch for ${project.id}`);
    }
  }
  return {
    ...project,
    name: copy.name,
    kicker: copy.kicker,
    summary: copy.summary,
    note: copy.note,
    tags: copy.tags,
    article: copy.article,
    images: project.images
      ? {
          title: copy.imageTitle ?? project.images.title,
          items: project.images.items.map((item, i) => ({ ...item, alt: copy.imageAlts![i] })),
        }
      : project.images,
    gallery: project.gallery
      ? {
          ...project.gallery,
          slides: project.gallery.slides.map((slide, i) => ({ ...slide, alt: copy.slideAlts![i] })),
        }
      : project.gallery,
  };
}

export function getProjects(locale: Locale): Project[] {
  if (locale === "pt") return projects;
  return projects.map((project) => apply(project, en[project.id]));
}

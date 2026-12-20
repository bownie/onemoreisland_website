import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://onemoreislandbook.com/",
    title: "The new book from Richard W. Bown. Coming '27",
    shortTitle: "The new book from Richard W. Bown. Coming '27",
    description:
      "Peter Watchett returned to Sandport to escape a complicated life in London. When his estranged brother Zak comes back, the past won't stay buried.",
    author: "Richard Bown",
    profile: "https://hardbittensoftie.com",
    ogImage: "one-more-island-social-v3.jpg",
    lang: "en",
    timezone: "Europe/Amsterdam",
    dir: "ltr",
    googleTagId: "G-3LDC1SR7WX",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: false,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/satnaing/astro-paper/edit/main/",
    },
    search: "pagefind",
  },
  socials: [
    {
      name: "bluesky",
      url: "https://bsky.app/profile/bownie.bsky.social",
      linkTitle: "Richard W. Bown on Bluesky",
    },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/in/richard-bown/",
      linkTitle: "Richard W. Bown on LinkedIn",
    },
    {
      name: "goodreads",
      url: "https://www.goodreads.com/author/show/59396333.Richard_W_Bown",
      linkTitle: "Richard W. Bown on Goodreads",
    },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x",        url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});

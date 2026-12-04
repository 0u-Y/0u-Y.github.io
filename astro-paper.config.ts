import { defineAstroPaperConfig } from "./src/types/config";

// Personal information lives here. Empty contacts are intentionally hidden.
export const profile = {
  name: "YoungWoo Yang",
  introduction:
    "I contribute to open-source Ethereum projects. I’m interested in the design and implementation of blockchain protocols.",
  introductionKo:
    "블록체인 프로토콜의 설계와 구현에 관심이 있고, 이더리움 오픈소스에 기여하고 있습니다.",
  github: "https://github.com/0u-Y",
  email: "yyw1000@naver.com",
};

export default defineAstroPaperConfig({
  site: {
    url: "https://ericyang.dev",
    title: `${profile.name} — Research & Open Source`,
    author: profile.name,
    description: "Research notes and open-source work by YoungWoo Yang.",
    lang: "en",
    timezone: "Asia/Seoul",
  },
  posts: { perPage: 12, perIndex: 6, scheduledPostMargin: 0 },
  features: {
    lightAndDarkMode: false,
    dynamicOgImage: false,
    showArchives: false,
    showBackButton: true,
    editPost: { enabled: false },
    search: false,
  },
  socials: [
    ...(profile.github ? [{ name: "github", url: profile.github }] : []),
    ...(profile.email
      ? [{ name: "mail", url: `mailto:${profile.email}` }]
      : []),
  ],
  shareLinks: [],
});

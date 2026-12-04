import { getRelativeLocaleUrl } from "astro:i18n";

export type Language = "en" | "ko";
export type Translations = Partial<Record<Language, string>>;

export function getLanguage(path: string): Language {
  return /^\/ko(?:\/|$)/.test(path) ? "ko" : "en";
}

export function localizedPath(path: string, lang: Language): string {
  return getRelativeLocaleUrl(lang, path.replace(/^\/ko(?=\/|$)/, ""));
}

export const ui = {
  en: {
    home: "Home",
    research: "Research",
    "open-source": "Open Source",
    about: "About",
    navigation: "Main navigation",
    language: "Language",
    unavailable: "Translation not available",
    skip: "Skip to content",
    selected: "Selected writing",
    recent: "Recent writing",
    noWriting: "No posts yet.",
    noEntries: "No posts yet.",
    researchDescription:
      "Notes on papers I’ve read and analysis of protocol design and implementation.",
    openSourceDescription: "A monthly record of my open-source contributions.",
    monthly: "Monthly report",
    sample: "Sample",
    sampleArticle: "Sample article",
    sampleNotice:
      "This example shows the format. It contains no record of actual research or contributions.",
    updated: "Updated",
    email: "Email",
    builtWith: "Built with AstroPaper",
  },
  ko: {
    home: "Home",
    research: "Research",
    "open-source": "Open Source",
    about: "About",
    navigation: "주 메뉴",
    language: "언어",
    unavailable: "아직 번역이 없습니다",
    skip: "본문으로 건너뛰기",
    siteDescription: "YoungWoo Yang의 연구 노트와 오픈소스 기여 기록.",
    selected: "주요 글",
    recent: "최근 글",
    noWriting: "아직 공개한 글이 없습니다.",
    noEntries: "아직 공개한 글이 없습니다.",
    researchDescription:
      "읽은 논문을 정리하고, 프로토콜의 설계와 구현을 분석합니다.",
    openSourceDescription: "오픈소스에 기여한 내용을 월별로 정리합니다.",
    monthly: "월간 기록",
    sample: "예시",
    sampleArticle: "예시 글",
    sampleNotice:
      "글의 구성을 보여주는 예시입니다. 실제 연구나 기여 내역은 담지 않았습니다.",
    updated: "수정",
    email: "이메일",
    builtWith: "AstroPaper로 제작",
  },
};

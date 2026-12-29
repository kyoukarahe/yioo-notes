export function postLanguage(value) {
  if (value === undefined) return "ko";
  if (!["ko", "en", "ja"].includes(value)) throw new Error(`Unsupported post language: ${value}`);
  return value;
}

export function translationSource(value) {
  if (value === undefined) return undefined;
  if (typeof value !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(value)) throw new Error("Invalid translationOf slug");
  return value;
}

// Resolve only published peers. An unresolved or ambiguous group must fail the build.
export function attachLanguageAlternates(posts) {
  const bySlug = new Map(posts.map(post => [post.slug, post]));
  const groups = new Map();
  for (const post of posts) {
    if (post.translationOf) {
      const source = bySlug.get(post.translationOf);
      if (!source || source === post || source.translationOf || source.lang === post.lang) {
        throw new Error(`Invalid or unpublished translation source for ${post.slug}`);
      }
    }
    const key = post.translationOf ?? post.slug;
    const group = groups.get(key) ?? [];
    if (group.some(peer => peer.lang === post.lang)) throw new Error(`Duplicate ${post.lang} translation for ${key}`);
    group.push(post);
    groups.set(key, group);
  }
  for (const group of groups.values()) {
    const alternates = group.length > 1 ? group.map(post => ({lang: post.lang, url: post.url, canonicalUrl: post.canonicalUrl})).sort((a,b) => a.lang.localeCompare(b.lang)) : [];
    for (const post of group) post.alternates = alternates;
  }
  return posts;
}

const labels = {
  ko: {
    name: "한국어", locale: "ko_KR",
    allPosts: "글 목록", articleLanguage: "글 언어",
    onThisPage: "이 글의 목차", tableOfContents: "글 목차", heading: "제목",
    skipToContent: "본문으로 건너뛰기", mainNavigation: "주요 메뉴", footerNavigation: "하단 메뉴",
    keepReading: "이어 읽기", relatedPosts: "같이 읽을 글", tags: title => `${title}의 태그`,
    imageComparison: "확대 이미지 비교", before: "원본", after: "적용",
    reliefComparison: "양각·음각 확대 비교", normal: "일반", emboss: "양각", deboss: "음각",
  },
  en: {
    name: "English", locale: "en_US",
    allPosts: "All posts", articleLanguage: "Article language",
    onThisPage: "On this page", tableOfContents: "Table of contents", heading: "Heading",
    skipToContent: "Skip to content", mainNavigation: "Main navigation", footerNavigation: "Footer navigation",
    keepReading: "Keep reading", relatedPosts: "Related posts", tags: title => `Tags for ${title}`,
    imageComparison: "Close-up comparison", before: "Before", after: "After",
    reliefComparison: "Emboss and deboss close-up", normal: "No relief", emboss: "Emboss", deboss: "Deboss",
    categories: { implementation: "AI & Implementation", finance: "Finance" },
    nav: { "/": "Home", "/tools/": "Tools", "/notes/": "Notes" },
    footer: { "/": "Yioo Home", "/terms.html": "Terms", "/privacy_policy.html": "Privacy Policy", "/contact.html": "Contact" },
  },
  ja: {
    name: "日本語", locale: "ja_JP",
    allPosts: "記事一覧", articleLanguage: "記事の言語",
    onThisPage: "目次", tableOfContents: "記事の目次", heading: "見出し",
    skipToContent: "本文へスキップ", mainNavigation: "メインメニュー", footerNavigation: "フッターメニュー",
    keepReading: "続けて読む", relatedPosts: "関連記事", tags: title => `${title}のタグ`,
    imageComparison: "拡大比較", before: "変更前", after: "変更後",
    reliefComparison: "エンボス・デボス拡大比較", normal: "なし", emboss: "エンボス", deboss: "デボス",
    categories: { implementation: "AIと実装", finance: "金融" },
    nav: { "/": "ホーム", "/tools/": "ツール", "/notes/": "ノート" },
    footer: { "/": "Yioo ホーム", "/terms.html": "利用規約", "/privacy_policy.html": "プライバシーポリシー", "/contact.html": "お問い合わせ" },
  },
};

export const uiText = lang => labels[postLanguage(lang)];
export const languageName = lang => uiText(lang).name;
export const ogLocale = lang => uiText(lang).locale;
export const categoryLabel = (category, lang) => uiText(lang).categories?.[category.id] ?? category.label;
export const navLabel = (item, lang) => uiText(lang).nav?.[item.href] ?? item.label;
export const footerLabel = (item, lang) => uiText(lang).footer?.[item.href] ?? navLabel(item, lang);

// Only validated language codes and static labels enter this HTML. Titles are escaped separately.
export function languageBadge(lang) {
  const code = postLanguage(lang);
  return code === "ko" ? "" : `<span class="post-lang-badge" aria-label="${languageName(code)}">${code.toUpperCase()}</span>`;
}

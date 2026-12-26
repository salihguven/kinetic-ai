const FEEDS = {
  all: {
    label: "Öne çıkanlar",
    query: '("yapay zeka" OR "artificial intelligence" OR "generative AI")',
  },
  models: {
    label: "Modeller ve şirketler",
    query: '(OpenAI OR Anthropic OR Gemini OR "AI model")',
  },
  products: {
    label: "Ürünler ve araçlar",
    query: '("AI tools" OR "AI assistant" OR "yapay zeka araçları" OR "AI productivity")',
  },
  research: {
    label: "Araştırma ve politika",
    query: '("AI research" OR "AI regulation" OR "yapay zeka araştırma" OR "AI safety")',
  },
};

function decodeEntities(value = "") {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => decodeCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => decodeCodePoint(parseInt(n, 16)))
    .trim();
}

function decodeCodePoint(value) {
  return Number.isInteger(value) && value >= 0 && value <= 0x10ffff && !(value >= 0xd800 && value <= 0xdfff)
    ? String.fromCodePoint(value)
    : "";
}

function readTag(xml, tag) {
  const match = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i").exec(xml);
  return match ? decodeEntities(match[1]) : "";
}

function getSourceUrl(xml) {
  return /<source\b[^>]*\burl=["'](https:\/\/[^"']+)["'][^>]*>/i.exec(xml)?.[1] || "";
}

function safeHttpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function parseRss(xml, topic) {
  const now = Date.now();
  return xml.split(/<item\b[^>]*>/i).slice(1).map((item) => {
    const publishedAt = Date.parse(readTag(item, "pubDate"));
    return {
      title: readTag(item, "title"),
      url: safeHttpsUrl(readTag(item, "link")),
      source: readTag(item, "source") || "Yayıncı bilgisi yok",
      sourceUrl: safeHttpsUrl(getSourceUrl(item)),
      publishedAt: Number.isFinite(publishedAt) ? new Date(publishedAt).toISOString() : null,
      topic,
    };
  }).filter((item) => {
    const age = item.publishedAt ? now - Date.parse(item.publishedAt) : Infinity;
    return item.title && item.url && item.publishedAt && age >= -6 * 60 * 60 * 1000 && age <= 7 * 24 * 60 * 60 * 1000;
  });
}

export function getNewsTopics() {
  return Object.entries(FEEDS).map(([id, feed]) => ({ id, label: feed.label }));
}

export async function getPublicNews(topic = "all") {
  const selectedTopic = Object.hasOwn(FEEDS, topic) ? topic : "all";
  const feed = FEEDS[selectedTopic];
  const url = new URL("https://news.google.com/rss/search");
  url.searchParams.set("q", `${feed.query} when:7d`);
  url.searchParams.set("hl", "tr");
  url.searchParams.set("gl", "TR");
  url.searchParams.set("ceid", "TR:tr");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      cache: "no-store",
      redirect: "error",
      headers: { "User-Agent": "KineticAI News Reader/1.0" },
    });
    if (!response.ok) throw new Error(`Haber kaynağı HTTP ${response.status}`);
    const xml = await response.text();
    const seen = new Set();
    const articles = parseRss(xml, selectedTopic)
      .filter((article) => {
        const key = article.title.toLocaleLowerCase("tr-TR").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
      .slice(0, 30);
    return { articles, updatedAt: new Date().toISOString(), topic: selectedTopic, error: null };
  } catch (error) {
    console.error("PUBLIC NEWS FEED ERROR:", error.name || error.message);
    return { articles: [], updatedAt: new Date().toISOString(), topic: selectedTopic, error: "Haber kaynağına şu anda ulaşılamıyor. Biraz sonra yeniden deneyin." };
  } finally {
    clearTimeout(timer);
  }
}

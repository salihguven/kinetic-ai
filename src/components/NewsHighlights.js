"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

function formatDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short", timeZone: "Europe/Istanbul" }).format(new Date(value));
}

export default function NewsHighlights({ darkMode }) {
  const [news, setNews] = useState({ state: "loading", articles: [] });

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/news?topic=all", { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || "Haberler şu anda yüklenemiyor.");
        setNews({ state: "ready", articles: result.articles.slice(0, 3) });
      })
      .catch((error) => {
        if (error.name !== "AbortError") setNews({ state: "error", articles: [] });
      });
    return () => controller.abort();
  }, []);

  const shell = darkMode ? "border-zinc-800/80 bg-zinc-900/35" : "border-zinc-200 bg-white/75";
  return (
    <section aria-labelledby="news-highlights-title" className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
      <div className={`rounded-2xl border p-5 sm:p-6 ${shell}`}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-violet-300">GÜNCEL · KAYNAKLI HABERLER</p>
            <h2 id="news-highlights-title" className="mt-1 text-lg font-semibold tracking-tight sm:text-xl">Yapay zekâ gündeminden</h2>
          </div>
          <Link href="/haberler" className="touch-target inline-flex items-center text-sm font-medium text-violet-300 hover:text-violet-200">Tüm haberler <span aria-hidden="true" className="ml-1">→</span></Link>
        </div>

        {news.state === "loading" ? (
          <div role="status" aria-label="Güncel haberler yükleniyor" className="mt-4 grid gap-2 md:grid-cols-3">
            {[0, 1, 2].map((item) => <div key={item} className="h-24 animate-pulse rounded-xl bg-black/[0.08] dark:bg-white/[0.04]" />)}
          </div>
        ) : news.state === "error" || !news.articles.length ? (
          <p role="status" className="mt-4 rounded-xl border border-white/[0.07] px-4 py-3 text-sm opacity-65">Haber akışı şu an alınamıyor. <Link href="/haberler" className="underline underline-offset-2">Haberler sayfasından yeniden deneyin.</Link></p>
        ) : (
          <div className="mt-4 grid gap-2 md:grid-cols-3">
            {news.articles.map((article) => (
              <a key={article.url} href={article.url} target="_blank" rel="noopener noreferrer" className="group flex min-h-28 flex-col rounded-xl border border-white/[0.07] px-4 py-3 transition hover:border-violet-300/30">
                <span className="text-[11px] text-gray-400">{article.source}{article.publishedAt ? ` · ${formatDate(article.publishedAt)}` : ""}</span>
                <span className="mt-2 line-clamp-2 text-sm font-medium leading-5 group-hover:text-violet-200">{article.title}</span>
              </a>
            ))}
          </div>
        )}
        <p className="mt-3 text-[11px] leading-5 opacity-45">Başlıklar Google Haberler RSS’inden gelir; bağlantılar özgün yayıncıya yönlendirir.</p>
      </div>
    </section>
  );
}

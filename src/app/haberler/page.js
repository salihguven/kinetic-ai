import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import KineticLogo from "@/components/KineticLogo";
import { getNewsTopics, getPublicNews } from "@/lib/publicNews";

export const metadata = {
  title: "Yapay zekâ haberleri | KineticAI",
  description: "Yapay zekâ modelleri, üretken AI ürünleri ve çalışma araçlarıyla ilgili güncel haberleri yayıncı ve kaynak bağlantılarıyla takip edin.",
  alternates: { canonical: "/haberler" },
  openGraph: {
    title: "Yapay zekâ haberleri | KineticAI",
    description: "Yapay zekâ dünyasından güncel haberler; yayın tarihi ve özgün haber kaynağıyla.",
    type: "website",
  },
};

function formatDate(value) {
  if (!value) return "Tarih belirtilmemiş";
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Istanbul",
  }).format(new Date(value));
}

function NewsLoading() {
  return <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12" role="status" aria-live="polite">
    <div className="h-48 animate-pulse rounded-3xl border border-white/10 bg-[#10111a]" />
    <div className="mt-6 grid gap-3 md:grid-cols-2">{Array.from({ length: 4 }, (_, index) => <div key={index} className="h-40 animate-pulse rounded-2xl border border-white/[0.09] bg-[#10111a]" />)}</div>
    <span className="sr-only">Güncel haberler yükleniyor.</span>
  </div>;
}

async function NewsFeed({ searchParams }) {
  await connection();
  const params = await searchParams;
  const topic = typeof params?.konu === "string" ? params.konu : "all";
  const query = typeof params?.ara === "string" ? params.ara.trim().slice(0, 80) : "";
  const [{ articles, updatedAt, error }, topics] = await Promise.all([
    getPublicNews(topic),
    Promise.resolve(getNewsTopics()),
  ]);
  const filteredArticles = query
    ? articles.filter((article) => `${article.title} ${article.source}`.toLocaleLowerCase("tr-TR").includes(query.toLocaleLowerCase("tr-TR")))
    : articles;

  return (
    <main className="min-h-screen bg-[#080910] text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0d0f19]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
          <Link href="/" className="touch-target inline-flex items-center gap-2.5 text-base font-semibold tracking-tight"><KineticLogo size={29} />KineticAI</Link>
          <nav aria-label="Sayfa gezinme" className="flex items-center gap-1 sm:gap-3">
            <Link href="/urunler" className="touch-target inline-flex items-center rounded-lg px-2 text-xs text-gray-300 hover:text-white sm:px-3 sm:text-sm">Ürünler</Link>
            <Link href="/updates" className="touch-target inline-flex items-center rounded-lg px-2 text-xs text-gray-300 hover:text-white sm:px-3 sm:text-sm">Güncellemeler</Link>
            <Link href="/app" className="touch-target inline-flex items-center rounded-xl border border-white/10 px-3 text-xs font-medium hover:bg-white/[0.06] sm:px-4 sm:text-sm">Uygulamayı aç</Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-[#10111a] px-5 py-7 sm:px-9 sm:py-10">
          <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 bg-cover bg-center opacity-35 sm:block" style={{ backgroundImage: "linear-gradient(90deg, #10111a 0%, rgba(16,17,26,.4) 100%), url('/kineticai-hero.webp')" }} />
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-violet-300">KineticAI · Haber masası</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Yapay zekâ dünyasında neler oluyor?</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-300 sm:text-base sm:leading-7">Modeller, AI ürünleri ve üretken yapay zekâ alanındaki haberleri yayın tarihi ve özgün yayıncı bağlantısıyla takip edin.</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-400">
            <span className="inline-flex items-center gap-2"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />Google Haberler RSS üzerinden canlı kaynak</span>
            <span aria-hidden="true">·</span>
            <span>Son kontrol: {formatDate(updatedAt)}</span>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Haber konuları" className="flex flex-wrap gap-2">
            {topics.map((item) => (
              <Link key={item.id} href={item.id === "all" ? "/haberler" : `/haberler?konu=${item.id}`} aria-current={topic === item.id ? "page" : undefined}
                className={`touch-target inline-flex items-center rounded-full border px-3 text-xs transition ${topic === item.id ? "border-violet-400/40 bg-violet-400/10 text-violet-200" : "border-white/10 text-gray-400 hover:border-white/20 hover:text-white"}`}>
                {item.label}
              </Link>
            ))}
          </nav>
          <form action="/haberler" method="get" className="flex gap-2">
            {topic !== "all" && <input type="hidden" name="konu" value={topic} />}
            <label className="sr-only" htmlFor="news-search">Başlık veya yayıncı ara</label>
            <input id="news-search" name="ara" defaultValue={query} placeholder="Başlık veya yayıncı ara" className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/10 bg-[#10111a] px-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-violet-400/60 sm:w-64" />
            <button className="min-h-11 rounded-xl border border-white/10 px-4 text-sm text-gray-200 transition hover:bg-white/[0.06]" type="submit">Ara</button>
          </form>
        </div>

        {error ? (
          <div role="status" className="mt-6 rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-5 text-sm text-amber-100">{error}</div>
        ) : filteredArticles.length ? (
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {filteredArticles.map((article, index) => (
              <article key={`${article.url}-${index}`} className="group flex min-w-0 flex-col rounded-2xl border border-white/[0.09] bg-[#10111a] p-5 transition hover:border-violet-300/25 sm:p-6">
                <div className="flex items-start justify-between gap-3 text-xs text-gray-500">
                  <span className="min-w-0 truncate font-medium text-gray-300">{article.source}</span>
                  <time className="shrink-0" dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                </div>
                <h2 className="mt-4 text-lg font-semibold leading-7 tracking-tight text-white sm:text-xl">{article.title}</h2>
                <div className="mt-5 flex-1" />
                <a href={article.url} target="_blank" rel="noopener noreferrer" className="touch-target mt-4 inline-flex w-fit items-center gap-2 text-sm font-medium text-violet-300 transition group-hover:text-violet-200">
                  Haberin kaynağına git <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-white/[0.09] bg-[#10111a] p-7 text-sm text-gray-400">
            {query ? "Bu akışta aramanızla eşleşen başlık bulunamadı." : "Kaynak şu anda bu konuda yeni haber döndürmedi. Daha sonra yeniden kontrol edin."}
          </div>
        )}

        <p className="mt-6 max-w-4xl text-xs leading-5 text-gray-500">Haber başlıkları harici yayıncılardan alınır ve özgün habere yönlendirir. İçerik, yayın tarihi ve erişim koşulları ilgili yayıncıya aittir. Akışta haber bulunmaması, o konuda haber olmadığı anlamına gelmeyebilir.</p>
      </section>

      <footer className="border-t border-white/[0.07] px-4 py-7 text-center text-xs text-gray-500 sm:px-5 sm:py-8">© KineticAI by True Kinetic Studios</footer>
    </main>
  );
}

export default function NewsPage({ searchParams }) {
  return <Suspense fallback={<NewsLoading />}><NewsFeed searchParams={searchParams} /></Suspense>;
}

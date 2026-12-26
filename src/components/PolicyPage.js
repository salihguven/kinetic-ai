import Link from "next/link";

export default function PolicyPage({ title, updated = "17 Kasım 2026", sections }) {
  return (
    <main className="min-h-screen bg-[#080910] px-5 py-10 text-white sm:px-6 sm:py-14">
      <article className="mx-auto max-w-3xl space-y-7 leading-7 text-gray-300">
        <Link href="/" className="inline-flex min-h-12 items-center text-emerald-300 hover:underline">← KineticAI ana sayfa</Link>
        <p className="text-sm font-medium text-emerald-400">KineticAI by True Kinetic Studios</p>
        <h1 className="text-3xl font-bold text-white sm:text-4xl">{title}</h1>
        <p className="text-sm text-gray-500">Son güncelleme: {updated}</p>
        {sections.map(({ heading, body }) => <section key={heading}><h2 className="mb-2 text-xl font-bold text-white">{heading}</h2><p>{body}</p></section>)}
        <nav className="flex flex-wrap gap-4 border-t border-white/10 pt-6 text-sm">
          <Link href="/gizlilik-politikasi" className="text-emerald-300 hover:underline">Gizlilik</Link>
          <Link href="/kullanim-kosullari" className="text-emerald-300 hover:underline">Kullanım koşulları</Link>
          <Link href="/cerez-politikasi" className="text-emerald-300 hover:underline">Çerezler</Link>
          <Link href="/veri-silme" className="text-emerald-300 hover:underline">Veri silme</Link>
        </nav>
      </article>
    </main>
  );
}

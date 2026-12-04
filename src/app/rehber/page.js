import Link from "next/link";
import KineticLogo from "@/components/KineticLogo";

export const metadata = {
  title: "Yapay zekâ sağlayıcı bağlantı rehberi | KineticAI",
  description: "KineticAI'ye AI sağlayıcısı bağlamadan önce API anahtarını, ücret modelini ve güvenlik kontrollerini nasıl inceleyeceğinizi öğrenin.",
  alternates: { canonical: "/rehber" },
};

const sections = [
  ["API anahtarı nedir?", "API anahtarı, bir uygulamanın sağlayıcı hesabınız adına model çağrısı yapmasını sağlayan özel bir erişim bilgisidir. Şifre gibi davranır: sohbet kutusuna, ekran görüntüsüne veya geri bildirim formuna yazmayın; kimseyle paylaşmayın."],
  ["Bağlamadan önce kontrol listesi", "Sağlayıcının resmi sitesinden anahtar oluşturun, anahtarın hangi projeye bağlı olduğunu kontrol edin, mümkünse harcama ve hız sınırı belirleyin. Ücretsiz katman varsa güncel şartlarını sağlayıcının fiyat sayfasından okuyun. KineticAI günlük uygulama kotası, sağlayıcının kendi kotasının yerine geçmez."],
  ["Model seçerken nelere bakılır?", "Hızlı ve kısa işler için küçük modeller, uzun metin veya kod incelemesi için daha güçlü modeller tercih edilebilir. Model adı tek başına kalite garantisi değildir; bağlam uzunluğu, görsel desteği, hız, fiyat ve sağlayıcının veri politikasını birlikte değerlendirin."],
  ["Web araması ne zaman kullanılmalı?", "Güncel haber, fiyat, mevzuat veya program bilgisi soruyorsanız web aramasını açın ve yanıtın altındaki kaynakları kontrol edin. Kalıcı ve genel bilgiler için arama gerekmeyebilir. Arama sonucu bulunsa bile önemli kararları asıl kaynaktan doğrulayın."],
  ["Veri ve güvenlik", "API anahtarları KineticAI'nin bulut çalışma alanına gönderilmez. Sohbet, not ve görevler hesabınıza özel çalışma alanında eşitlenebilir. Hassas belgeleri yüklemeden önce kişisel bilgileri ve kimlik bilgilerini çıkarın. Bir anahtar açığa çıktıysa sağlayıcı panelinden hemen iptal edip yenisini oluşturun."],
  ["İlk bağlantıyı test etme", "Anahtarı ekledikten sonra önce kısa ve hassas olmayan bir istek gönderin: örneğin bir metni iki cümlede özetlemesini isteyin. Yanıt gelmiyorsa anahtarın etkinliğini, seçilen modelin sağlayıcı tarafından desteklenip desteklenmediğini ve hesabın kota durumunu kontrol edin. KineticAI'deki günlük istek hakkı ile sağlayıcının token veya harcama limiti farklı sayaçlardır."],
  ["Yanıtları nasıl değerlendirmeli?", "Model yanıtını doğrudan doğru kabul etmeyin. Güncel bilgi sorularında kaynakları açın; kodu çalıştırmadan önce inceleyin; sağlık, hukuk ve para konularında yetkili kaynak veya uzman görüşü alın. KineticAI, farklı sağlayıcıları karşılaştırmaya yardımcı olan bir çalışma alanıdır; doğruluk garantisi veren bir otorite değildir."],
];

export default function GuidePage() {
  return <main className="min-h-screen bg-[#080910] text-white">
    <header className="border-b border-white/10"><div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
      <Link href="/" className="inline-flex items-center gap-2 font-semibold"><KineticLogo size={29} />KineticAI</Link>
      <nav className="flex gap-3 text-sm text-gray-400"><Link href="/urunler" className="hover:text-white">Ürünler</Link><Link href="/updates" className="hover:text-white">Güncellemeler</Link></nav>
    </div></header>
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[.22em] text-emerald-300">KineticAI rehberi</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">Bir AI sağlayıcısını güvenli biçimde bağlama</h1>
      <p className="mt-5 text-base leading-7 text-gray-300">KineticAI, farklı sağlayıcılardaki kendi erişiminizi tek bir çalışma alanında kullanmanıza yardımcı olur. Bu sayfa, bağlantı kurmadan önce bilmeniz gereken pratik noktaları açıklar.</p>
      <div className="mt-10 space-y-8">{sections.map(([title, body]) => <section key={title} className="border-t border-white/10 pt-6"><h2 className="text-xl font-semibold">{title}</h2><p className="mt-3 leading-7 text-gray-300">{body}</p></section>)}</div>
      <section className="mt-10 rounded-2xl border border-white/10 bg-white/[.03] p-5 sm:p-7"><h2 className="text-xl font-semibold">Kısa kurulum akışı</h2><ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-gray-300"><li>Sağlayıcının resmi panelinden API anahtarı oluştur.</li><li>KineticAI&apos;de API bağlantısı ekle ekranını aç ve anahtarı yalnızca ilgili alana yapıştır.</li><li>Model listesini yenile ve bağlantıyı kısa bir istekle dene.</li><li>İşin bitince sağlayıcının panelinden kullanım ve harcama limitini kontrol et.</li></ol></section>
      <div className="mt-10 rounded-2xl border border-amber-300/20 bg-amber-300/[.06] p-5 text-sm leading-6 text-amber-100">KineticAI bir model sağlayıcısı değildir. API ücretleri, limitler ve veri işleme koşulları seçtiğiniz sağlayıcıya aittir ve zamanla değişebilir.</div>
      <p className="mt-8 text-sm text-gray-400"><Link href="/hakkimizda" className="text-emerald-300 underline">KineticAI hakkında</Link> · <Link href="/gizlilik-politikasi" className="text-emerald-300 underline">Gizlilik politikası</Link> · <Link href="/geri-bildirim" className="text-emerald-300 underline">Geri bildirim</Link></p>
    </article>
    <footer className="border-t border-white/10 px-4 py-7 text-center text-xs text-gray-500">© KineticAI by True Kinetic Studios</footer>
  </main>;
}

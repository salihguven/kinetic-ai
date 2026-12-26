// KineticAI Developer Blog içeriği. Yazılar statiktir: yeni yazı eklemek için
// bu dosyaya bir nesne eklemek yeterli; listeleme ve artikel sayfaları
// (/blog ve /blog/[slug]) veriyi buradan türetir.
import {
  Code2,
  Database,
  Flag,
  ShieldCheck,
  Sparkles,
} from "@/components/KineticIcons";

export const blogCategories = {
  vision: { label: "Vizyon", icon: Sparkles, accent: "violet" },
  engineering: { label: "Mühendislik", icon: Code2, accent: "emerald" },
  security: { label: "Güvenlik", icon: ShieldCheck, accent: "amber" },
  infrastructure: { label: "Altyapı", icon: Database, accent: "sky" },
  product: { label: "Ürün", icon: Flag, accent: "rose" },
};

const blogPosts = [
  {
    slug: "kendi-anahtarin-kendi-calisma-alanin",
    title: "Kendi Anahtarın, Kendi Çalışma Alanın: KineticAI'yi Neden İnşa Ettik?",
    excerpt:
      "Yapay zekâ araçları çoğu zaman tek bir sağlayıcıya kilitliyor. KineticAI'nin çıkış noktası basit: anahtarlar sizde kalsın, araçlar bir arada çalışsın.",
    category: "vision",
    tags: ["vizyon", "byok", "çalışma alanı"],
    createdAt: "2026-11-28T09:00:00+03:00",
    body: `Yapay zekâ araçları her geçen gün çoğalıyor; ancak deneyim çoğu zaman tek bir sağlayıcının ekosistemine kilitli geliyor. KineticAI'nin çıkış noktası hiç karmaşık değil: **anahtarlar sizde kalsın, araçlar bir arada çalışsın.** Bu yazıda ürünün doğuş hikâyesini ve ardındaki üç kararı anlatıyoruz.

## Sorun: Dağınık yapay zekâ deneyimi

Farklı modellerle çalışan biri bugün genellikle şöyle bir döngünün içinde:

- Hızlı ve ekonomik çıkarımlar için bir sağlayıcı kullanmak,
- Kaliteli uzun bağlamlı işler için başka bir servise geçmek,
- Notları, istem defterini ve görev takibini üç ayrı uygulamada tutmak.

Her geçişte konuşma geçmişi, sistem istemleri ve çalışma düzeni sıfırdan kuruluyor. KineticAI bu dağınıklığı tek bir çalışma alanında birleştirmek için tasarlandı.

## Karar 1: BYOK — Kendi Anahtarınla Getir

KineticAI'de orta katman yok, gizli fiyat farkı yok. Kendi API anahtarınızı doğrudan bağlıyorsunuz. Bunun三类 somut faydası var:

- **Şeffaf maliyet:** Ödemelerinizi doğrudan seçtiğiniz sağlayıcının kendi ücretlendirmesine göre yapıyorsunuz.
- **Model özgürlüğü:** OpenAI, Google Gemini, Groq ve OpenRouter arasında geçiş, sohbet ekranından birkaç dokunuş.
- **Bağımlılıksız veri:** Sağlayıcı değiştirseniz bile sohbetleriniz, notlarınız ve görevleriniz olduğu yerde kalıyor.

## Karar 2: Üç pillar, tek çalışma alanı

Ürünü tek bir "sohbet kutusu" yapmak yerine birbirini besleyen üç bölüme ayırdık:

1. **Sohbet** — seçtiğiniz sağlayıcı ve modelle akış halinde Gespräch... yani yanıt alın; aynı sohbette model değiştirebilin.
2. **Not Stüdyosu** — metin ve dosyalardan özet, çalışma rehberi veya kısa testler üretin.
3. **Görevler** — hedefleri uygulanabilir adımlara bölün, ilerlemeyi tek ekranda izleyin.

Böylece "yaz stüdyosunda düşündüğüm şeyi görevlere dökmek" gibi günlük bir akış, uygulama değiştirmeden olabiliyor.

## Karar 3: Beta, ama ciddi bir beta

KineticAI ücretsiz sunuluyor ve kötüye kullanımı önlemek için günlük 100 istek sınırı uygulanıyor. Beta etiketimizi taşımamızın sebebi de bu: ürünü gerçek kullanımlarla birlikte olgunlaştırıyoruz. Verdığınız her geri bildirim gündeme alınıyor; sürecin nasıl işlediğini [geliştirici günlüğündeki ürün yazımızda](/blog/geri-bildirimden-guncellemeye) anlattık.

## Sırada ne var?

Kısa vadede sağlayıcı başına kullanım görünürlüğü ve daha zengin dışa aktarma seçenekleri üzerinde çalışıyoruz. Uzun vadede ise hedefimiz net: kendi anahtarınızla çalışan, sınırsız şekilde özelleştirilebilir bir yapay zekâ çalışma alanı.

Denemek için [kayıt olun](/app) —_beta sürümünde tüm bölümler açık._`,
  },
  {
    slug: "dort-saglayici-tek-sohbet-akisi",
    title: "Dört Sağlayıcı, Tek Sohbet Akışı: Çok Katmanlı Mimari Nasıl Çalışıyor?",
    excerpt:
      "OpenAI, Gemini, Groq ve OpenRouter farklı protokoller speaks... konuşur. Bunları tek bir akışkan sohbet deneyimine dönüştürmenin mühendislik hikâyesi.",
    category: "engineering",
    tags: ["mimari", "streaming", "sağlayıcılar"],
    createdAt: "2026-11-18T09:00:00+03:00",
    body: `KineticAI çekirdeğinde dört farklı sağlayıcı ailesi var: OpenAI, Google Gemini, Groq ve OpenRouter. Dördü de "chat" endpoint'i sunuyor gibi görünse de cevap formatlarından hata kodlarına kadar birbinden farklı davranıyor. Bu yazıda hepsini tek bir sohbet deneyiminin arkasına saklayan adaptör mimarisini anlatıyoruz.

## Sorun: Her sağlayıcının kendi dili var

Aynı istemi dörde gönderip gelen yanıtı birleştirmeye çalışdiğiniz şunlarla karşılaşırsınız:

- Farklı akış (stream) paket biçimleri ve sonlandurma sinyalleri,
- Sağlayıcıya özgü hata ve kota yanıtları,
- Bağlam penceresi davranışlarının ve system mesajı kurallarının farklılıkları.

Uygulama katmanının bu ayrıntıları görmemesi için hepsini tek bir sözleşmenin arkasına gizliyoruz.

## Adaptör deseni

Her sağlayıcı aynı arayüzü uygular; sohbet ekranı yalnızca bu sözleşmeyi bilir:

\`\`\`js
// Her sağlayıcı aynı sözleşmeye uyar
const adapters = {
  openai: createOpenAIAdapter(),
  gemini: createGeminiAdapter(),
  groq: createGroqAdapter(),
  openrouter: createOpenRouterAdapter(),
};

// Sohbet ekranı tek arayüzü görür:
streamChat({ provider: "groq", model, messages, apiKey })
  .onDelta((token) => appendToActiveMessage(token))
  .onDone(() => finalizeMessage())
  .onError(showRecoverableError);
\`\`\`

Yeni bir sağlayıcı eklemek, çekirdeğe dokunmadan tek bir adaptör dosyası yazmak demek. Bu sayede Groq gibi hızlı çıkarım sunan servisleri, desen kalitesi yüksek modellerin yanına "hız seçeneği" olarak ekleyebiliyoruz.

## Model değiştirmek, sekme atlatmak değil

Kullanıcı aynı sohbet içinde model değiştirdiğinde olan bitenler:

1. Geçmiş mesajlar, yeni sağlayıcının bağlam kurallarına göre yeniden dizilir.
2. Sistem istemleri ve kullanıcı tercihleri korunur.
3. Yanıt akışı kesintisiz yeni modele devredilir.

Kritik decision: geçmişi yeniden düzenlerken sağlayıcının izin verdiği en büyük makul mesaj sayısı ile token bütçesini dengeliyoruz; böylece uzun sohbetler unexpected kopmalar olmadan devam ediyor.

## Akış hissi: token token gelmeli

Kullanıcı tarafında "yanıt hazırlandıkça görünmeli" ilkesinden vazgeçmedik. Delta'lar geldiği anda ekrana yazılıyor; iptal edildiği anda istemci tarafında akış kapatılıp sağlanılan yanıt taslağı korunuyor. Hata durumunda ise hatayı yutmak yerine, hangi sağlayıcıda olduğunu söyleyen anlaşılır bir mesaj gösteriyoruz.

## OpenRouter: tek kapıdan çok model

OpenRouter adaptörümüz ayrı bir dünyа: yüzlerce model tek kimlikle erişilebilir kılıyor. Kullanıcı için bu, sağlayıcı ayarına hiç girmeden model keşfetmek anlamına geliyor. Bizim içinse güzel bir yan etki: yeni bir model çıktığında uygulamamızda tek bir satır değişikliğiyle vitrine çıkabiliyor.

Bir sonraki yazıda güvenlik tarafının —anahtarların neden sunucuda yaşamadığımızı— hikâyesini anlatıyoruz.`,
  },
  {
    slug: "api-anahtarlari-tarayicinizda",
    title: "API Anahtarınız Bizim Sunucumuzda Durmaz: Güvenlik Katmanlarımız",
    excerpt:
      "Kendi anahtarınla çalışan bir üründe asıl soru güvenlidir. Anahtarların nerede yaşadığını, isteklerin nasıl iletildiğini ve savundığımız katmanları açıkça anlatıyoruz.",
    category: "security",
    tags: ["güvenlik", "gizlilik", "byok"],
    createdAt: "2026-11-09T09:00:00+03:00",
    body: `Kendi API anahtarınızı bağladığınız bir üründe ilk soru şudur: "Bu anahtar gidiyor nereye?" KineticAI'de cevabı net tutmayı ilke edindik. Bu yazıda güvenliğin hangi katmanlarda durduğunu, nelerin bilinçli olarak yapılmadığını ve sizin tarafınızda nelerin yapılabileceğini anlatıyoruz.

## Anahtar nerede yaşıyor?

- API anahtarınız hesabınıza bağlı bulut eşitlemesinin **dışında** tutulur; sohbetler, notlar ve görevler eşitlenirken anahtarlar dahil edilmez.
- Anahtar, oluşturduğunuz cihazın tarayıcı deposunda kalır.
- Bir AI isteği gönderdiğinizde mesajınız ve anahtarınız, isteği seçtiğiniz modele iletacak şekilde KineticAI sunucusundan geç_er; kalıcı bir mağazalamaya tabi tutulmaz.

## Neden sunucu üzerinden geçiyor?

Tarayıcıdan birçok sağlayıcıya doğrudan istek göndermek pratikte CORS kısıtlarına, karışık hata semantiklerine ve tarayıcı eklentilerinin göreceği anahtarlara yol açıyor. İsteği kendi sunucumuzdan geçirerek:

1. İstek ve yanıtı tek bir yerde doğruluyor,
2. Kötüye usemi sınırlayan günlük kota uyguluyoruz,
3. Sağlayıcı yanıtlarını uygulama geneline tek formatta normalize ediyoruz.

## Savunma katmanları

| Katman | Ne yapıyor? |
| --- | --- |
| Taşıma güvenliği | Tüm трафик HTTPS; sıkı HSTS başlığı |
| Çerçeveleme koruması | \`X-Frame-Options: DENY\` ile tıkla-kazan (clickjacking) engeli |
| İçerik türü kilidi | \`X-Content-Type-Options: nosniff\` |
| Yetki kısımları | \`Permissions-Policy\` ile kamera, mikrofon ve konum varsayılan olarak kapalı |
| İstek kotası | Hesap başına günlük 100 istek ile kötüye usem freni |
| Veri ayrımı | Firestore kuralları her dokumenti yalnız sahibine okunabilir/yazılabilir kılar |

## Sizin tarafınızda neler yapılabilir?

- Anahtarınızı yalnızca ihtiyaç duyduğunuz sağlayıcılar için oluşturun ve gerekli ise ayrı ayrı kısıtlayın.
- Ortak kullanılan cihazlarda oturumu kapatmayı alışkanlık haline getirin.
- Hesabınızı sildiğinizde tarayıcı deposundaki yerel verileri de temizleyin; anahtarlar buluta hiç çıkmadığı için silme işlemi cihazınızda tamamlanır.

Gizliliğin tüm ayrıntıları [gizlilik politikamızda](/gizlilik-politikasi) belgelidir. Güvenlikle ilgili bir bulgu fark ederseniz [güvenlik bildirim kanalımız](/geri-bildir?type=security) bize ulaşmanın en hızlı yolu.`,
  },
  {
    slug: "firestore-ile-canli-esitleme",
    title: "Sohbetiniz Her Cihazda Yaşıyor: Firestore ile Canlı Eşitleme",
    excerpt:
      "Masaüstünde başladığınız sohbete telefondan devam edebilmek gerçek zamanlı bir veri katmanı gerektirir. Eşitleme mimarimizi, çakışma stratejimizi ve sınırlarımızı anlatıyoruz.",
    category: "infrastructure",
    tags: ["veritabani", "eşitleme", "firestore"],
    createdAt: "2026-11-02T09:00:00+03:00",
    body: `KineticAI'de bir sohbete ofiste başlaysanız akşam telefandan devam edebilirsiniz. Bunu mümkün kılan, hesabınıza bağlı canlı bir veri katmanı: Cloud Firestore. Bu yazıda eşitlemenin nasıl çalıştığını, çakışklarda ne yaptığımızı ve bilinçli olarak neri eşitlemedi 미miızı anlatıyoruz.

## Gerçek zamanlı dinleyiciler

Çalışma alanı, Firestore üzerindeki koleksiyonlara abonelik即以 dinleyici kurar. Bir cihazda oluşan değişiklik—anıttır yayılır, diğer cihazlardaki arayüz kendini günceller. Yeni bir cihaz oturum açtığında ise geçmişi tek seferde çeker ve ardından aynı dinleyicilere katılır.

Pratikte bunun anlamı:

- Sekmeler arası, hatta cihazlar arası gecikme saniyeler içindedir.
- Ağ momentarily koptuğunda istemci kuyruğu korunur; bağlantı dönince senkronize edilir.

## Veri nasıl şekillendirildi?

- Her kullanıcının verisi kendi alt ağacında tutulur;安全 kuralları documento sahibine göre yazılmıştır.
- Sohbet listesi gibi frequently okunan yüzeyler için hafif, düzleştirilmiş kayıtlar; mesaj içerikleri gibi nadir okunan yükler için ayrı kayıtlar tercih ettik.
- Notlar ve görevler kendi koleksiyonlarında yaşar; böylece tek bir özelliğin yoğunluğu diğerlerinin yivını etkilemez.

## Çakışma olursa ne oluyor?

Aynı sohbeti iki cihazda simultaneously düzenlemek uç bir durum; yine de için bir-strateji var:

1.Alan düzeyinde birleştirilebilen değişikliklerde (ör. farklı mesajların eklenmesi) her ikisi korunur.
2. Aynı alan çakışığında en son yazan kazanır; kaybeden cihaz sunucudaki sürümü görerek kendini hizalar.
3. Kullanıcıya sessizce veri kaybı yaşatmamak için kritik aksiyonlarda (silme gibi) geri alma imkânı tutuyoruz.

## Neleri eşitlemiyoruz?

Liste kısa ve kasıtlı: **API anahtarları eşitlenmez.** Bunların cihazda kalması, [güvenlik yazımızda](/blog/api-anahtarlari-tarayicinizda) anlattığımız tasarımın doğal sonucudur. Tema tercihleri gibi hafıza ayarları ise hesabınıza eşitlenir; böylece cihazlar arasında tutarlı bir görünüm elde edersiniz.

## Ölçek notları

Firestore'in faturalandırması okuma/yazma başına çalıştığı için baştan itibaren veri boyutunu küçük tutmayı hedefledik: liste view'ları özet alanlarla çalışır, tam içerik yalnız必要 olduğunda çekilir. Bu disiplin hem kullanıcı deneyimini hem de kota tüketimini Koruyor.`,
  },
  {
    slug: "geri-bildirimden-guncellemeye",
    title: "Beta'dan Ürüne Giden Hat: Geri Bildirimden Güncellemeye",
    excerpt:
      "Bir beta'yı anlamli kılan özellik sayısı değil, geri bildirimin dönüş hızıdır. KineticAI'de bir önerinin güncelleme sayfasına nasıl dönüştüğünü anlatıyoruz.",
    category: "product",
    tags: ["ürün", "beta", "geri bildirim"],
    createdAt: "2026-10-24T09:00:00+03:00",
    body: `KineticAI beta sürümünde. Bunun en büyük sorumluluğu da bizde: üretilen her özelliğin kalitesini ancak gerçek kullanımlarda ölçebiliyoruz. Bu yazıda geri bildirimin ürüne dönüştüğü hattı —kanallardan yayın kültürüne— anlatıyoruz.

## Kanallar: bildirim yollaryakı net

- **Hata bildirimi:** Uygulama içinden ya da /geri-bildir sayfasından; tekrarlanabilir adımlar bekliyoruz.
- **Özellik önerileri:** "Şunu da yapsa iyi olur" dedikleriniz için ayrı kanal; oylama ve tartışma burada yürüyor.
- **Güvenlik bildirimleri:**Sorunlu bulguları özel değerlendirmeye atan ayrı giriş.

Her kanal formun sonunda doğru tip seçili gelir; böylece bir hata报告u asla öneri kutusuna düşmez.

## Üç aşamalı süzgeç

Gelen geri bildirimler üç süzgeçten geçer:

1. **Topla** — kanaldan gelen her kayıt tek havuzda tipleri ve ek bağlamıyla birleşir.
2. **Eti** — haftalık değerlendirmede etki ve efor rough skoru atanır; yinelenen temalar ürün temasına dönüşür.
3. **Yayınla** — hayata geçen değişiklik sürüm notuyla Belgesel'r; kullanıcıya dokunan her şey /updates sayfasinda görünür.

## Yayın kültürü: changelog bir üründür

Güncelleme sayfasını bir "yapıştırma yeri" instead bir ürün yüzeyi olarak tasarladık:

- Her önemli değişiklik kategori_with (yeni özellik, iyileştirme, hata düzeltmesi, duyuru) ve sürüm bilgisiyle yayınlanır.
- Büyük sürümlerde görsel ve video ekliyoruz; çünkü bir akışın değişimini görmek, açıklamaktan daha ikna edici.
- Küçük düzeltmelerde kısa tutuyoruz; okuma süresi dakikalarla ölçulan bir sayfa hedefliyoruz.

Admin panelde yazılan not, yayına alındığı anda herkese açıх olur; hiçbir sürüm notu ayrı bir iletişimKANalı gerektirmez.

## Sıra sizde

Beta'nın en değerli yanı,路线图 üzerinde doğrudan söz hakkınız olması. Bir davranışı confused bulduysanız hata bildirimi, eksik gördüğünüz bir parça için özellik önerisi yeterli. Good habit: büyük değişiklikleri /updates takip sayfasından izleyin; her ayın themesi orada toplanıyor.

Bir sonraki yazıda görüşmek üzere —mutfağa notularımızda devam ediyoruz.`,
  },
];

// Okuma süresini yaklaşık hesapla (dakika cinsinden, en az 1).
export function calculateReadMinutes(body) {
  const words = String(body || "").trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

// Markdown gövdesinden ## ve ### başlıklarını çıkar (içindekiler için).
export function extractBlogHeadings(markdown) {
  const counts = new Map();
  return String(markdown || "")
    .split("\n")
    .flatMap((line) => {
      const match = line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/);
      if (!match) return [];
      const text = match[2].replace(/[*_`]/g, "").trim();
      const base =
        text
          .normalize("NFKD")
          .replace(/[̀-ͯ]/g, "")
          .toLocaleLowerCase("tr-TR")
          .replace(/ı/g, "i")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "") || "bolum";
      const count = counts.get(base) || 0;
      counts.set(base, count + 1);
      return [{ level: match[1].length, text, id: count ? `${base}-${count + 1}` : base }];
    });
}

// Yayınlanmış yazıları en yeni eskİye sıralı, okuma süreli şekilde döndür.
export function getPublishedBlogPosts() {
  return blogPosts
    .map((post) => ({ ...post, readMinutes: calculateReadMinutes(post.body) }))
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export function findBlogPost(slug) {
  return blogPosts.find((post) => post.slug === slug) || null;
}

// Bir yazının daha yeni/eski komşularını döndür (alt navigasyon için).
export function getAdjacentBlogPosts(slug) {
  const sorted = getPublishedBlogPosts();
  const index = sorted.findIndex((post) => post.slug === slug);
  if (index === -1) return { newer: null, older: null };
  return {
    newer: index > 0 ? sorted[index - 1] : null,
    older: index < sorted.length - 1 ? sorted[index + 1] : null,
  };
}

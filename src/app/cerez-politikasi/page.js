import PolicyPage from "@/components/PolicyPage";
export const metadata = { title: "Çerez Politikası | KineticAI", description: "KineticAI çerez ve tarayıcı depolama kullanımı." };
export default function CookiePolicyPage() { return <PolicyPage title="Çerez Politikası" sections={[
  { heading: "Gerekli tarayıcı depolaması", body: "Oturum, tema, dil, çalışma alanı ve güvenlik tercihleri için localStorage veya Firebase oturum çerezleri kullanılabilir. Bunlar hizmetin çalışması için gereklidir ve reklam profili oluşturmak amacıyla kullanılmaz." },
  { heading: "Reklam çerezleri", body: "Google AdSense yalnızca çerez tercihi banner’ında izin verdiğinizde yüklenir. Reddetmeniz temel hizmeti engellemez; reklam kişiselleştirme tercihlerini Google ayarlarından da yönetebilirsiniz." },
  { heading: "Tercihi değiştirme", body: "Tarayıcı ayarlarından site verilerini temizleyerek banner’ı yeniden açabilirsiniz. Çerezler hakkında sorularınız için truekineticservices@gmail.com adresine yazabilirsiniz." },
]}/>; }

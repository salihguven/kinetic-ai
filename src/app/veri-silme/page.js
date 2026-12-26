import PolicyPage from "@/components/PolicyPage";
export const metadata = { title: "Veri Silme Talebi | KineticAI", description: "KineticAI hesabı ve kişisel veriler için silme talebi." };
export default function DataDeletionPage() { return <PolicyPage title="Veri Silme Talebi" sections={[
  { heading: "Hesaptan silme", body: "Oturum açtıktan sonra Hesap ve Güvenlik bölümündeki hesap silme işlemini kullanabilirsiniz. Firebase hesabınız ve KineticAI’ye bağlı çalışma alanı kaydı silinir; API anahtarları tarayıcıda tutulduğu için kullandığınız cihazlarda site verilerini ayrıca temizleyin." },
  { heading: "E-posta ile başvuru", body: "Oturum açamıyorsanız truekineticservices@gmail.com adresine ‘Veri silme talebi’ konusuyla yazın. Hesabınızla ilişkili e-posta adresini belirtin; parolanızı veya API anahtarınızı göndermeyin. Kimlik doğrulaması gerekebilir." },
  { heading: "Kapsam", body: "Silme talebi KineticAI’nin kontrol ettiği hesap ve destek kayıtlarını kapsar. Firebase, Google, AI sağlayıcıları ve web arama hizmetlerinin kendi yedekleri ve kayıtları kendi politikalarına tabidir." },
]}/>; }

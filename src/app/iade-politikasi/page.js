import PolicyPage from "@/components/PolicyPage";
export const metadata = { title: "İade Politikası | KineticAI", description: "KineticAI beta hizmetinde ödeme ve iade politikası." };
export default function RefundPolicyPage() { return <PolicyPage title="İade Politikası" sections={[
  { heading: "KineticAI ödemeleri", body: "Bu beta sürümünde KineticAI içinde ücretli abonelik, satın alma veya otomatik ödeme akışı bulunmamaktadır. Bu nedenle KineticAI tarafından tahsil edilmiş bir abonelik bedeli veya iade işlemi yoktur." },
  { heading: "Üçüncü taraf sağlayıcılar", body: "Bağladığınız OpenAI, Google, Groq, OpenRouter veya diğer sağlayıcıların ücretleri KineticAI’ye ait değildir. Bu sağlayıcıların kendi faturalandırma ve iade koşulları geçerlidir." },
  { heading: "İletişim", body: "KineticAI içinde ücretli bir özellik sunulmaya başlanırsa fiyat, iptal ve iade koşulları ödeme öncesinde ayrı ve açık şekilde yayınlanacaktır. Sorular: truekineticservices@gmail.com." },
]}/>; }

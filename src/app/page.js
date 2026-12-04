import PublicLanding from "@/components/PublicLanding";

export const metadata = {
  title: "KineticAI | Kendi AI sağlayıcılarınla çalışma alanı",
  description:
    "KineticAI ile kendi AI sağlayıcılarını tek bir çalışma alanında bağla; sohbet et, kaynaklarını incele, notlarını düzenle ve görevlerini planla.",
  keywords: ["KineticAI", "AI çalışma alanı", "kendi API anahtarı", "AI sohbet", "kaynak stüdyosu"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "KineticAI | Kendi AI sağlayıcılarınla çalışma alanı",
    description: "Sohbet, kaynak ve görevlerini kendi bağladığın AI sağlayıcılarıyla tek bir çalışma alanında yönet.",
    type: "website",
    locale: "tr_TR",
    url: "https://truekinetichub.com.tr/",
  },
  twitter: {
    card: "summary_large_image",
    title: "KineticAI | AI çalışma alanı",
    description: "Kendi AI sağlayıcılarınla sohbet, kaynak ve görev çalışma alanı.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "KineticAI",
  applicationCategory: "ProductivityApplication",
  operatingSystem: "Web",
  description: "Kendi AI sağlayıcılarını bağlayarak sohbet, kaynak ve görev çalışma alanını tek yerde yönetmeye yardımcı olan beta web uygulaması.",
  url: "https://truekinetichub.com.tr/",
  creator: { "@type": "Organization", name: "True Kinetic Studios" },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <PublicLanding />
    </>
  );
}

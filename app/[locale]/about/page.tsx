import { AboutClient } from "@/components/pages/about-client"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About ADA Ceramics | Professional Ceramic Tableware Manufacturer & Supplier",
  description:
    "ADA Ceramics is the brand of Chaozhou Ada Ceramics Co., Ltd. (registration number 91445103MAC46QQ284), registered on 2022-11-10. Production roots trace to a family ceramic workshop founded in 1990. Based in Chaozhou, Guangdong, China.",
  alternates: {
    canonical: "https://www.adaceramics.com/en/about",
    languages: {
      en: "https://www.adaceramics.com/en/about",
      es: "https://www.adaceramics.com/es/about",
      fr: "https://www.adaceramics.com/fr/about",
      de: "https://www.adaceramics.com/de/about",
      pt: "https://www.adaceramics.com/pt/about",
      it: "https://www.adaceramics.com/it/about",
      nl: "https://www.adaceramics.com/nl/about",
      ja: "https://www.adaceramics.com/ja/about",
      "x-default": "https://www.adaceramics.com/en/about",
    },
  },
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return <AboutClient locale={locale} />
}

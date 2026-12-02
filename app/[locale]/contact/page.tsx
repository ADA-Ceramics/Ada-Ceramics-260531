import { ContactClient } from "@/components/pages/contact-client"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us | ADA Ceramics",
  description: "Get in touch with ADA Ceramics for wholesale inquiries, custom OEM orders, price quotes and business cooperation. Fast reply & professional service worldwide.",
  alternates: {
    canonical: "https://www.adaceramics.com/en/contact",
    languages: {
      en: "https://www.adaceramics.com/en/contact",
      es: "https://www.adaceramics.com/es/contact",
      fr: "https://www.adaceramics.com/fr/contact",
      de: "https://www.adaceramics.com/de/contact",
      pt: "https://www.adaceramics.com/pt/contact",
      it: "https://www.adaceramics.com/it/contact",
      nl: "https://www.adaceramics.com/nl/contact",
      ja: "https://www.adaceramics.com/ja/contact",
      "x-default": "https://www.adaceramics.com/en/contact",
    },
  },
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return <ContactClient locale={locale} />
}

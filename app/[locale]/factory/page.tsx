import { FactoryClient } from "@/components/pages/factory-client"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "ADA Ceramics Factory | China OEM Ceramic Tableware Manufacturing Factory",
  description:
    "Tour the ADA Ceramics production base in Chaozhou, Guangdong, China: 5,000 m2, 3 production lines and a team of 100 employees. Stock MOQ starts at 500 pieces; custom OEM projects start at 1,000-3,000 pieces. Third-party food-contact test reports (FDA / LFGB) with report number, issuing lab and test date on request.",
}

export default async function FactoryPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return <FactoryClient locale={locale} />
}

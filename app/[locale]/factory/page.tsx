import { FactoryClient } from "@/components/pages/factory-client"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "ADA Ceramics Factory | China OEM Ceramic Tableware Manufacturing Factory",
  description:
    "Tour the ADA Ceramics factory in Chaozhou: 5,000 sqm, 3 production lines and 100 staff. Registered in 2022. FDA/LFGB test reports with numbers, batch inspection records, OEM/ODM supply.",
}

export default async function FactoryPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return <FactoryClient locale={locale} />
}

import { AboutClient } from "@/components/pages/about-client"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About ADA Ceramics | Professional Ceramic Tableware Manufacturer & Supplier",
  description:
    "ADA Ceramics is the overseas B2B brand of Chaozhou Ada Ceramics Co., Ltd., registered in 2022, with production roots in a family workshop founded in 1990. Ceramic dinnerware, bakeware and drinkware for hotel, restaurant and private-label buyers.",
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return <AboutClient locale={locale} />
}

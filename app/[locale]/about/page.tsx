import { AboutClient } from "@/components/pages/about-client"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About ADA Ceramics | Professional Ceramic Tableware Manufacturer & Supplier",
  description:
    "ADA Ceramics is the brand of Chaozhou Ada Ceramics Co., Ltd. (registration number 91445103MAC46QQ284), registered on 2022-11-10. Production roots trace to a family ceramic workshop founded in 1990. Based in Chaozhou, Guangdong, China.",
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return <AboutClient locale={locale} />
}

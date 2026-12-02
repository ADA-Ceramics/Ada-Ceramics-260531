import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Award,
  Globe,
  ShieldCheck,
  Handshake,
  Building2,
  Users,
  Factory as FactoryIcon,
  Boxes,
} from "lucide-react"
import { Footer } from "@/components/layout/footer"
import { SiloBreadcrumb } from "@/components/silo/SiloBreadcrumb"
import { SiloFaq } from "@/components/silo/SiloFaq"
import { SiloCrossLinks } from "@/components/silo/SiloCrossLinks"
import type { SiloFaqItem } from "@/lib/silo/config"
import { locales } from "@/lib/i18n/config"
import { t } from "@/lib/i18n/translations"

const SITE_URL = "https://www.adaceramics.com"

interface AboutClientProps {
  locale: string
}

/** 品牌发展历程 */
const MILESTONES = ["1990", "2008", "2012", "2015", "2022", "2024"]


/** 企业核心实力 */
const STRENGTHS = [
  { icon: Building2, label: "5,000 sqm", desc: "Modern manufacturing base in Chaozhou, China's ceramic capital." },
  { icon: Users, label: "100 Employees", desc: "Skilled craftspeople, QC inspectors and trade specialists." },
  { icon: Globe, label: "50+ Countries", desc: "Reliable export experience across Europe, North America and beyond." },
  { icon: ShieldCheck, label: "FDA & LFGB", desc: "Food-safe compliance verified for international procurement." },
]

/** 经营理念 */
const PHILOSOPHY = [
  { icon: Award, title: "Quality First", desc: "Batch inspection records are kept for every order." },
  { icon: Handshake, title: "Partnership Mindset", desc: "We act as a long-term supply partner, not a one-off vendor, for growing brands." },
  { icon: Globe, title: "Global Reliability", desc: "Transparent communication and dependable lead times keep your supply chain stable." },
]

/** 办公室 & 团队实景照片 */
const GALLERY = [
  { src: "/high-quality-ceramic-manufacturer.webp", alt: "ADA Ceramics professional manufacturing base in Chaozhou, China" },
  { src: "/factory-monitoring-system.webp", alt: "ADA Ceramics digital production monitoring and management system" },
  { src: "/ceramic-manufacturer.webp", alt: "ADA Ceramics experienced ceramic production team at work" },
  { src: "/wholesale-ceramics-supplier.webp", alt: "ADA Ceramics wholesale supplier warehouse and order fulfilment" },
]

/** 全球合作品牌客户墙（文字化呈现，避免使用未授权 logo）*/
const CLIENT_SECTORS = [
  "Hotel & Hospitality Groups",
  "Restaurant Chains",
  "Café & Coffee Brands",
  "Retail & Department Stores",
  "Homeware Importers",
  "E-commerce Sellers",
  "Promotional & Gifting Brands",
  "Wholesale Distributors",
]

/** 内链区块：4 大一级产品 Silo + 工厂页 + OEM 一级页 */
const INTERNAL_LINKS = [
  { slug: "dinnerware", label: "Dinnerware Collection" },
  { slug: "bakeware", label: "Bakeware Collection" },
  { slug: "table-decor-drinkware", label: "Table Decor & Drinkware" },
  { slug: "oem-custom-ceramics", label: "OEM Custom Ceramics" },
]

const FAQS: SiloFaqItem[] = [
  {
    q: "What is the registered company behind ADA Ceramics?",
    a: "ADA Ceramics is the brand of Chaozhou Ada Ceramics Co., Ltd. (registration number 91445103MAC46QQ284), registered on 2022-11-10. Its production base in Chaozhou, Guangdong, China spans 5,000 m2, with 3 production lines and a team of 100 employees.",
  },
  {
    q: "What are ADA Ceramics' production roots?",
    a: "ADA Ceramics' production roots trace to a family ceramic workshop founded in 1990. Chaozhou Ada Ceramics Co., Ltd. was registered on 2022-11-10.",
  },
  {
    q: "What food-contact documentation can you provide?",
    a: "We can provide third-party food-contact test reports (FDA / LFGB) with report number, issuing lab and test date on request. Batch inspection records are kept for every order.",
  },
  {
    q: "Can ADA Ceramics support brand and enterprise cooperation?",
    a: "Yes. We work with hotel groups, restaurant chains, retailers and importers worldwide, offering tailored OEM/ODM programs and dependable bulk supply for established and growing brands.",
  },
]

export function AboutClient({ locale }: AboutClientProps) {
  const timelineLocale = locales.find((supportedLocale) => supportedLocale === locale) ?? "en"
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 2. Brand Hero Banner + H1 + slogan */}
      <section className="pt-32 pb-16 bg-[#f5f3ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 1. Silo Breadcrumb */}
          <SiloBreadcrumb locale={locale} slug="about" label="About Us" />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1a2e] leading-tight text-balance lg:max-w-lg">
                About ADA Ceramics | Professional Ceramic Tableware Manufacturer &amp; Supplier
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
                A trusted, manufacturer-backed ceramic brand with 30+ years of ceramic craftsmanship from our family workshop — partnering with global businesses through reliable
                <br className="hidden lg:block" />{" "}
                supply, certified quality and dedicated service.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#8b7355] text-white text-sm font-semibold transition-colors hover:bg-[#735f45]"
                >
                  Partner With Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/${locale}/factory`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border border-[#1a1a2e]/20 text-[#1a1a2e] text-sm font-semibold transition-colors hover:bg-[#1a1a2e]/5"
                >
                  Explore Our Factory
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/high-quality-ceramic-manufacturer.webp"
                alt="ADA Ceramics professional ceramic tableware manufacturer and global supplier"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Brand Journey Timeline */}
      <section className="notranslate bg-white py-16 lg:py-20" translate="no">
        <div className="mx-auto max-w-xl px-4 sm:px-0">
          <div className="mb-9 text-center sm:mb-8">
            <p className="mb-1.5 text-xs font-semibold text-[#8b7355]">{t(timelineLocale, "about.journey.eyebrow")}</p>
            <h2 className="font-serif text-xl text-[#1a1a2e] text-balance sm:text-2xl">
              {t(timelineLocale, "about.journey.heading")}
            </h2>
          </div>
          <ol className="relative ml-10 space-y-5 border-l border-[#8b7355]/25 sm:space-y-[18px]">
            {MILESTONES.map((year) => (
              <li key={year} className="relative pl-5 sm:pl-6">
                <span className="absolute -left-[6px] top-[5px] h-3 w-3 rounded-full bg-[#8b7355] ring-4 ring-white" />
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <span className="font-serif text-sm font-bold text-[#8b7355]">{year}</span>
                  <h3 className="text-sm font-semibold text-[#1a1a2e]">{t(timelineLocale, `about.journey.${year}.title`)}</h3>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t(timelineLocale, `about.journey.${year}.desc`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Enterprise Core Strength & Business Philosophy */}
      <section className="py-16 lg:py-20 bg-[#f5f3ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#8b7355] font-semibold mb-2">Why Partner With Us</p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1a1a2e] text-balance">
              Enterprise Core Strength &amp; Business Philosophy
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {STRENGTHS.map((s) => (
              <div key={s.label} className="bg-white rounded-xl p-6 text-center border border-black/5">
                <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-[#8b7355]/10 flex items-center justify-center">
                  <s.icon className="w-6 h-6 text-[#8b7355]" aria-hidden="true" />
                </div>
                <p className="font-serif text-xl font-bold text-[#1a1a2e]">{s.label}</p>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PHILOSOPHY.map((p) => (
              <div key={p.title} className="bg-white rounded-xl p-7 border border-black/5">
                <div className="w-12 h-12 mb-4 rounded-lg bg-[#1a1a2e]/5 flex items-center justify-center">
                  <p.icon className="w-6 h-6 text-[#1a1a2e]" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[#1a1a2e] mb-2">{p.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Office & Team Real Photos Gallery */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#8b7355] font-semibold mb-2">Inside ADA Ceramics</p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1a1a2e] text-balance">
              Our Office &amp; Team
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {GALLERY.map((img) => (
              <div key={img.src} className="relative aspect-square rounded-xl overflow-hidden shadow-sm">
                <Image
                  src={img.src || "/placeholder.svg"}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Global Cooperative Brand Client Wall */}
      <section className="py-16 lg:py-20 bg-[#f5f3ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#8b7355] font-semibold mb-2">Trusted Worldwide</p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1a1a2e] text-balance">
              Global Cooperative Brands &amp; Clients
            </h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              We supply established brands and enterprises across diverse sectors worldwide.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CLIENT_SECTORS.map((sector) => (
              <div
                key={sector}
                className="flex items-center justify-center text-center min-h-20 rounded-xl bg-white border border-black/5 px-4 py-5 text-sm font-medium text-[#1a1a2e]"
              >
                {sector}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Internal Link Block: 4 L1 silos + Factory + OEM */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#1a1a2e] mb-8 text-balance">
            Explore More About ADA Ceramics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INTERNAL_LINKS.map((link) => (
              <Link
                key={link.slug}
                href={`/${locale}/${link.slug}`}
                className="group flex items-center justify-between rounded-xl border border-black/10 p-5 transition-colors hover:border-[#8b7355] hover:bg-[#f5f3ef]"
              >
                <span className="font-medium text-[#1a1a2e]">{link.label}</span>
                <ArrowRight className="w-4 h-4 text-[#8b7355] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ))}
            <Link
              href={`/${locale}/factory`}
              className="group flex items-center justify-between rounded-xl border border-black/10 p-5 transition-colors hover:border-[#8b7355] hover:bg-[#f5f3ef]"
            >
              <span className="inline-flex items-center gap-2 font-medium text-[#1a1a2e]">
                <FactoryIcon className="w-4 h-4 text-[#8b7355]" aria-hidden="true" />
                Our Factory
              </span>
              <ArrowRight className="w-4 h-4 text-[#8b7355] transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="group flex items-center justify-between rounded-xl border border-black/10 p-5 transition-colors hover:border-[#8b7355] hover:bg-[#f5f3ef]"
            >
              <span className="inline-flex items-center gap-2 font-medium text-[#1a1a2e]">
                <Boxes className="w-4 h-4 text-[#8b7355]" aria-hidden="true" />
                Contact Us
              </span>
              <ArrowRight className="w-4 h-4 text-[#8b7355] transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Brand Cooperation FAQ + FAQPage Schema */}
      <SiloFaq faqs={FAQS} />

      {/* 9. Unified 4-silo cross-link footer component */}
      <SiloCrossLinks locale={locale} currentSlug="about" />

      {/* 10. Bottom CTA to Contact */}
      <section className="py-16 lg:py-20 bg-[#f5f3ef]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#1a1a2e] mb-4 text-balance">
            Ready to Build a Reliable Ceramic Partnership?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Talk to our team about wholesale supply, brand cooperation and OEM/ODM programs.
          </p>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#8b7355] text-white font-semibold transition-colors hover:bg-[#735f45]"
          >
            Contact Us
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}

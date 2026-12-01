import type { SiloFaqItem } from "@/lib/silo/config"

interface SiloFaqProps {
  faqs: SiloFaqItem[]
}

/**
 * FAQ 问答区块：5 条 B 端采购高频问答，抓取谷歌问答长尾词、适配精选片段。
 * 配套的 FAQPage Schema 在页面模板中统一注入。
 */
export function SiloFaq({ faqs }: SiloFaqProps) {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#1a1a2e] mb-8 text-balance">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-[#e7e2d8]">
          {faqs.map((faq) => (
            <article key={faq.q} className="py-5 first:pt-0 last:pb-0">
              <h3 className="font-medium text-[#1a1a2e]">{faq.q}</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">{faq.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

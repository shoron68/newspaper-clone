import Image from 'next/image'
import { ChevronRight } from 'lucide-react'

export function NewsGrid({ category }) {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between border-b pb-2">
        <h2 className="text-[24px] font-bold flex items-center gap-2">
          {category} <ChevronRight className="h-5 w-5" />
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-3 cursor-pointer group pb-6 border-b sm:border-0 sm:pb-0 last:border-0">
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <Image
                src={`/world-news-.jpg?height=200&width=350&query=world+news+${i}`}
                alt="News"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <h3 className="font-bold text-[18px] leading-snug group-hover:text-primary">
              মা হারানো ২ বছরের শিশুর জন্য আর কেউ নেই এ পৃথিবীতে
            </h3>
            <div className="text-[12px] text-muted-foreground">৫ ঘণ্টা আগে</div>
          </div>
        ))}
      </div>
    </section>
  )
}

import Image from 'next/image'
import { ChevronRight } from 'lucide-react'

export function CategorySection({ title }) {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between border-b pb-2">
        <h2 className="text-[24px] font-bold flex items-center gap-2 cursor-pointer hover:text-primary">
          {title} <ChevronRight className="h-5 w-5" />
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="md:col-span-2 space-y-4 cursor-pointer group">
          <div className="relative aspect-video overflow-hidden rounded-lg">
            <Image src="/politics-news.png" alt="Feature" fill className="object-cover" />
          </div>
          <h3 className="text-[18px] md:text-2xl font-bold leading-tight group-hover:text-primary transition-colors">
            সদ্য সাবেক প্রধানমন্ত্রী শেখ হাসিনার পদত্যাগ নিয়ে রাষ্ট্রপতি যা বলেছিলেন
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 hidden sm:block">
            রাষ্ট্রপতি মো. সাহাবুদ্দিন বলেছেন, শেখ হাসিনার পদত্যাগের দালিলিক প্রমাণ তাঁর কাছে নেই। গত বছর শেখ হাসিনার পদত্যাগের বিষয়ে রাষ্ট্রপতি
            যা বলেছিলেন...
          </p>
        </div>
        <div className="md:col-span-2 space-y-4 divide-y">
          {[1, 2, 3].map((i) => (
            <div key={i} className="pt-4 first:pt-0 flex gap-4 group cursor-pointer">
              <div className="flex-1 space-y-1">
                <h4 className="font-bold text-[14px] md:text-base leading-snug group-hover:text-primary transition-colors">
                  ইউক্রেন যুদ্ধে রাশিয়ার পারমাণবিক হুমকি ও ইউরোপের উদ্বেগ
                </h4>
                <div className="text-[10px] text-muted-foreground">২ ঘণ্টা আগে</div>
              </div>
              <div className="relative w-20 h-20 shrink-0 overflow-hidden rounded">
                <Image
                  src={`/category-news-.jpg?height=80&width=80&query=category+news+${i}`}
                  alt="Thumbnail"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

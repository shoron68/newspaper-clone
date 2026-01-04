import Image from 'next/image'

export function HeroSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 border-b pb-8">
      <div className="space-y-4">
        <div className="relative aspect-video md:aspect-video overflow-hidden rounded-lg">
          <Image src="/bangladesh-news-politics.jpg" alt="Hero news" fill className="object-cover" priority />
        </div>
        <h2 className="text-[20px] md:text-[30px] font-bold leading-tight hover:text-primary cursor-pointer transition-colors">
          আগামী সংসদ নির্বাচন কবে, জানালেন আসিফ নজরুল
        </h2>
        <p className="text-muted-foreground text-[14px] leading-relaxed">
          আইন, বিচার ও সংসদবিষয়ক উপদেষ্টা আসিফ নজরুল বলেছেন, আগামী বছরের ডিসেম্বরের মধ্যে সংসদ নির্বাচন হতে পারে। শুক্রবার বেসরকারি
          একটি টেলিভিশনের অনুষ্ঠানে এ কথা বলেন তিনি।
        </p>
        <div className="text-[12px] text-muted-foreground">১৭ মিনিট আগে</div>
      </div>

      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex gap-4 group cursor-pointer border-b md:border-0 pb-4 md:pb-0">
            <div className="flex-1 space-y-2">
              <h3 className="font-bold text-base md:text-[18px] group-hover:text-primary transition-colors line-clamp-2 md:line-clamp-none">
                {i === 1
                  ? 'সদ্য সাবেক প্রধানমন্ত্রী শেখ হাসিনার পদত্যাগ নিয়ে যা বললেন রাষ্ট্রপতি'
                  : i === 2
                    ? 'ভেনেজুয়েলার বিরুদ্ধে মার্কিন নিষেধাজ্ঞা'
                    : 'নতুন কোনো রাজনৈতিক দল আসছে কি না?'}
              </h3>
              <div className="text-[10px] md:text-[12px] text-muted-foreground">৩ ঘণ্টা আগে</div>
            </div>
            <div className="relative w-20 h-20 md:w-24 md:h-24 shrink-0 overflow-hidden rounded-md">
              <Image
                src={`/news-thumbnail-.jpg?height=100&width=100&query=news+thumbnail+${i}`}
                alt="Thumbnail"
                fill
                className="object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

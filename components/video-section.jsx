import { Play } from 'lucide-react'
import Image from 'next/image'

export function VideoSection() {
  return (
    <section className="bg-slate-900 text-[#fff] rounded-xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-[24px] font-bold flex items-center gap-2">
          ভিডিও <Play className="h-5 w-5 fill-current" />
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 relative aspect-video overflow-hidden rounded-lg group cursor-pointer">
          <Image src="/video-thumbnail-main.jpg" alt="Main video" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Play className="h-12 w-12 text-[#fff] fill-current" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black/80 to-transparent">
            <h3 className="font-bold text-[18px]">ভেনেজুয়েলার প্রেসিডেন্ট নিকোলাস মাদুরো ও তাঁর স্ত্রীকে নিয়ে ট্রাম্প যা বললেন</h3>
          </div>
        </div>
        {[1, 2].map((i) => (
          <div key={i} className="space-y-2 group cursor-pointer">
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <Image
                src={`/abstract-video-waves.png?height=150&width=200&query=video+${i}`}
                alt="Video"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Play className="h-8 w-8 text-white/80 fill-current" />
              </div>
            </div>
            <h4 className="text-[12px] font-medium leading-snug">কেন প্রতিবছর ভেনেজুয়েলায় হঠাৎ বিদ্রোহ দেখা দেয়?</h4>
          </div>
        ))}
      </div>
    </section>
  )
}

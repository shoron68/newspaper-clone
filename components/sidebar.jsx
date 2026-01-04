import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Sidebar() {
  const news = [
    { title: 'সপ্তম বর্ষে পদার্পণ করছে বঙ্গবন্ধু সাংস্কৃতিক উৎসব', time: '১ ঘণ্টা আগে' },
    { title: 'বন্যার কবলে ফেনী ও নোয়াখালীর আরও এলাকা', time: '২ ঘণ্টা আগে' },
    { title: 'আট দিন পর স্বাভাবিক ট্রেন চলাচল শুরু', time: '৪ ঘণ্টা আগে' },
    { title: 'আইনশৃঙ্খলা রক্ষায় কঠোর হওয়ার নির্দেশ', time: '৬ ঘণ্টা আগে' },
    { title: 'দ্রব্যমূল্য নিয়ন্ত্রণে মাঠ পর্যায়ে অভিযান', time: '৮ ঘণ্টা আগে' },
  ]

  return (
    <div className="space-y-8">
      <div className="lg:sticky lg:top-24 space-y-8">
        <div className="border rounded-lg p-4 bg-muted/30">
          <Tabs defaultValue="latest" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="latest">পঠিত</TabsTrigger>
              <TabsTrigger value="trending">আলোচিত</TabsTrigger>
            </TabsList>
            <TabsContent value="latest" className="space-y-4">
              {news.map((item, i) => (
                <div key={i} className="flex gap-4 border-b pb-4 last:border-0 group cursor-pointer">
                  <span className="text-[30px] font-bold text-muted-foreground/30">{i + 1}</span>
                  <div className="space-y-1">
                    <h4 className="font-medium text-[12px] leading-tight group-hover:text-primary transition-colors">
                      {item.title}
                    </h4>
                    <div className="text-[10px] text-muted-foreground">{item.time}</div>
                  </div>
                </div>
              ))}
            </TabsContent>
            <TabsContent value="trending">
              <p className="text-[12px] text-center py-8 text-muted-foreground">কোনো আলোচিত সংবাদ নেই</p>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold border-b pb-2">মতামত</h3>
          {[1, 2].map((i) => (
            <div key={i} className="space-y-2 group cursor-pointer">
              <p className="text-[12px] font-medium leading-relaxed group-hover:text-primary italic">
                "গণতন্ত্র পুনরুদ্ধারের যাত্রা শুরু হয়েছে, একে সংহত করতে হবে"
              </p>
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-slate-200" />
                <span className="text-[12px] text-muted-foreground">ফারুক মাহমুদ</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

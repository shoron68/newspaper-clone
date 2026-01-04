import { HeroSection } from '@/components/hero-section'
import { NewsGrid } from '@/components/news-grid'
import { Sidebar } from '@/components/sidebar'
import { VideoSection } from '@/components/video-section'
import { CategorySection } from '@/components/category-section'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <main className="container mx-auto px-[16px] py-[24px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-9 space-y-12">
            <HeroSection />
            <VideoSection />
            <CategorySection title="বাংলাদেশ" />
            <NewsGrid category="বিশ্ব" />
            <CategorySection title="বিনোদন" />
          </div>
          <aside className="lg:col-span-3">
            <Sidebar />
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  )
}

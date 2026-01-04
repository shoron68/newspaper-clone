import Link from 'next/link'
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'
import logo from "../public/alo.png"
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t mt-12 py-[32px] md:py-[48px]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <Image src={logo} alt="Logo" className="h-8 w-auto" />
            <p className="text-[10px] md:text-xs text-muted-foreground leading-relaxed">
              স্বত্ব © ২০২৫ প্রথম আলো | সম্পাদক ও প্রকাশক: মতিউর রহমান
            </p>
            <div className="flex gap-4">
              <Facebook className="h-5 w-5 text-muted-foreground hover:text-blue-600 cursor-pointer" />
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-blue-400 cursor-pointer" />
              <Instagram className="h-5 w-5 text-muted-foreground hover:text-pink-600 cursor-pointer" />
              <Youtube className="h-5 w-5 text-muted-foreground hover:text-red-600 cursor-pointer" />
            </div>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h4 className="font-bold mb-4 text-sm md:text-base">বিভাগ</h4>
            <ul className="text-sm space-y-2 text-muted-foreground">
              {[
                { name: 'বাংলাদেশ', slug: 'bangladesh' },
                { name: 'বিশ্ব', slug: 'world' },
                { name: 'রাজনীতি', slug: 'politics' },
                { name: 'অর্থনীতি', slug: 'economy' },
              ].map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/section/${item.slug}`}
                    className="cursor-pointer transition-colors duration-300 hover:text-red-600"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h4 className="font-bold mb-4 text-[14px] md:text-base">অন্যান্য</h4>
            <ul className="text-sm space-y-2 text-muted-foreground">
              {['বিজ্ঞাপন', 'সার্কুলেশন', 'শর্তাবলি', 'গোপনীয়তা নীতি'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/section/${item}`}
                    className="cursor-pointer transition-colors duration-300 hover:text-red-600"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1 space-y-4">
            <h4 className="font-bold text-[14px] md:text-[16px]">মোবাইল অ্যাপ ডাউনলোড করুন</h4>
            <div className="flex flex-row lg:flex-col gap-2">
              <div className="h-10 w-32 bg-black rounded flex items-center justify-center text-white text-[10px] md:text-[14px] cursor-pointer">
                App Store
              </div>
              <div className="h-10 w-32 bg-black rounded flex items-center justify-center text-white text-[10px] md:text-[14px] cursor-pointer">
                Google Play
              </div>
            </div>
          </div>
        </div>
        <div className="border-t pt-8 text-center text-[10px] md:text-sm text-muted-foreground">
          প্রগতি সরণি, কুড়িল, ঢাকা ১২২৯ | ফোন: +৮৮ ০২ ২২২২২২২ | ইমেইল: info@prothomalo.com
        </div>
      </div>
    </footer>
  )
}

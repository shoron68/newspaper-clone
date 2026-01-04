'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Menu, Search, User, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import logo  from "../public/alo.png"

export function Header() {
  const navItems = [
    { name: 'সর্বশেষ', slug: 'latest' },
    { name: 'বাংলাদেশ', slug: 'bangladesh' },
    { name: 'বিশ্ব', slug: 'world' },
    { name: 'রাজনীতি', slug: 'politics' },
    { name: 'অর্থনীতি', slug: 'economy' },
    { name: 'খেলা', slug: 'sports' },
    { name: 'বিনোদন', slug: 'entertainment' },
    { name: 'লাইফস্টাইল', slug: 'lifestyle' },
  ]

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14 md:h-16">
          <div className="flex items-center gap-2 md:gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-75 sm:w-100">
                <nav className="flex flex-col gap-4 mt-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/section/${item.slug}`}
                      className="text-[18px] font-medium border-b pb-2 cursor-pointer transition-colors duration-300 hover:text-red-600"
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Menu className="h-6 w-6" />
            </Button>
            <span className="text-[10px] md:text-[14px] font-medium hidden sm:block">মঙ্গলবার, ২১ জানুয়ারি ২০২৫</span>
          </div>

          <Link href="/" className="shrink-0">
          <Image src={logo} width={200} height={60} alt="প্রথম আলো লোগো" />
          </Link>

          <div className="flex items-center gap-1 md:gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 md:h-10 md:w-10">
              <Search className="h-4 w-4 md:h-5 md:w-5" />
            </Button>
            <Button variant="ghost" size="sm" className="hidden xs:flex text-[12px] font-bold gap-1">
              <Globe className="h-3 w-3" />
              ENG
            </Button>
            <Button variant="outline" className="hidden md:flex items-center gap-2 bg-transparent">
              <User className="h-4 w-4" />
              লগইন
            </Button>
          </div>
        </div>

        <nav className="hidden md:flex items-center justify-center gap-6 py-3 border-t text-[14px] font-medium">
          {navItems.map((item) => (
            <Link
              key={item.slug}
              href={`/section/${item.slug}`}
              className="cursor-pointer transition-colors duration-300 hover:text-red-600"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

"use client";
import Link from "next/link";
import Image from "next/image";
import { menuConfig } from "@/menuConfig";
import MegaMenu from "./MegaMenu";

export default function NavBar() {
  return (
    <header className="w-full sticky top-0 z-50 bg-white border-b">
      {/* Top utility bar */}
      <div className="w-full bg-white">
        <div className="container h-9 flex items-center justify-between text-xs text-gray-700">
          <nav aria-label="Utility" className="flex gap-4 overflow-x-auto">
            {menuConfig.topBar.map((item) => (
              <Link key={item.label} href={item.href || '#'} className="hover:underline whitespace-nowrap">
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/admission/apply" className="inline-flex items-center rounded-full border px-3 py-1 text-gray-800 hover:bg-gray-50">
            Apply Now
          </Link>
        </div>
      </div>

      {/* Main row: logo left, primary menu centered */}
      <div className="w-full bg-white">
        <div className="container h-14 flex items-center gap-6">
          <div className="flex items-center gap-3 shrink-0">
            <Image src="/logo.png" alt="ADUST" width={36} height={36} className="rounded-full" />
            <Link href="/" className="font-bold text-gray-900">ADUST</Link>
          </div>
          <div className="flex-1" />
          <nav aria-label="Primary" className="hidden md:flex gap-6 text-sm mx-auto">
            {menuConfig.primary.map((item) => (
              item.children
                ? <MegaMenu key={item.label} item={item} />
                : <Link key={item.label} href={item.href || '#'} className="py-2 hover:underline">{item.label}</Link>
            ))}
          </nav>
          <div className="flex-1" />
        </div>
      </div>
    </header>
  );
}

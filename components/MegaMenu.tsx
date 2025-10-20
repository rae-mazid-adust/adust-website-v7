"use client";
import Link from "next/link";
import { useState } from "react";
import type { NavLink } from "@/types";

export default function MegaMenu({ item }: { item: NavLink }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="group relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <Link href={item.href || "#"} className="inline-flex items-center gap-1 py-2 hover:underline">{item.label}</Link>
      {item.children && open && (
        <div role="menu" className="absolute left-0 top-full w-[900px] bg-white shadow-2xl border rounded-2xl p-6 grid grid-cols-3 gap-6 z-50">
          {item.children.map((col) => (
            <div key={col.label}>
              <p className="font-semibold text-adust-blue mb-2">{col.label}</p>
              <ul className="space-y-1">
                {col.children?.map((link) => (
                  <li key={link.label}><Link className="hover:underline" href={link.href || '#'}>{link.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

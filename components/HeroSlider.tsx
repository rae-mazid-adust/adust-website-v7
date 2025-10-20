"use client";
import { useEffect, useState } from "react";
const slides = [
  { src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1600&auto=format&fit=crop", title: "Department of Electrical and Electronic Engineering", subtitle: "Atish Dipankar University of Science & Technology" },
  { src: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop", title: "Innovating for Bangladesh and Beyond", subtitle: "Science • Technology • Research" }
];
export default function HeroSlider() {
  const [idx, setIdx] = useState(0);
  useEffect(() => { const t = setInterval(() => setIdx((p)=>(p+1)%slides.length), 5000); return ()=>clearInterval(t); }, []);
  const s = slides[idx];
  return (
    <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
      <img src={s.src} alt="" className="absolute inset-0 w-full h-full object-cover brightness-[.65]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/20 to-transparent" />
      <div className="container relative h-full flex flex-col items-center justify-center text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold drop-shadow">{s.title}</h1>
        <p className="mt-3 text-lg opacity-90">{s.subtitle}</p>
        <div className="mt-6 flex gap-3">
          <a href="/about" className="btn">About University</a>
          <a href="/information" className="btn-outline">Information</a>
        </div>
      </div>
    </section>
  );
}

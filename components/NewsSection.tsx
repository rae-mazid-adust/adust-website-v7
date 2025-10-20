import news from "@/data/news.json";
export default function NewsSection() {
  return (
    <section className="section">
      <div className="container">
        <h3 className="text-2xl font-semibold mb-4">Latest News and Notices</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((n, idx) => (
            <article key={idx} className="card overflow-hidden">
              <img src={n.image} alt="" className="h-40 w-full object-cover" />
              <div className="p-4">
                <span className="text-xs text-gray-500">{n.date}</span>
                <h4 className="mt-2 font-semibold">{n.title}</h4>
                <div className="mt-3"><span className="badge">{n.tag}</span></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

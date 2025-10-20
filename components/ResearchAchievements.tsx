export default function ResearchAchievements() {
  return (
    <section className="section">
      <div className="container">
        <h3 className="text-2xl font-semibold mb-6">Success in Research & Achievements</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {["AI in Healthcare","Smart Textiles","Green Energy"].map((t) => (
            <div key={t} className="card p-6">
              <h4 className="font-semibold">{t}</h4>
              <p className="text-gray-600 mt-2">Highlight of a flagship project or award showcasing impact and outcomes.</p>
              <a className="btn-outline mt-4" href="/research">Read More</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

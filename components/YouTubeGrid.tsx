type Video = { id: string; title: string };
const sample: Video[] = [
  { id: "dQw4w9WgXcQ", title: "Alumni Testimonial" },
  { id: "oHg5SJYRHA0", title: "Student Experience" }
];
export default async function YouTubeGrid() {
  const videos = sample;
  return (
    <section className="section bg-gray-50">
      <div className="container">
        <h3 className="text-2xl font-semibold mb-4">Video Testimonials</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {videos.map((v) => (
            <div key={v.id} className="card p-2 overflow-hidden">
              <div className="aspect-video">
                <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${v.id}`} title={v.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
              </div>
              <div className="p-3"><p className="font-medium">{v.title}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

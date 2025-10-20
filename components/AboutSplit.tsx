export default function AboutSplit() {
  return (
    <section className="section">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <div className="flex items-center gap-6">
          <img src="/logo.png" alt="ADUST logo" className="h-28 w-28 rounded-full border shadow" />
          <div>
            <h3 className="text-2xl font-semibold">About ADUST</h3>
            <p className="text-gray-600 mt-2">ADUST leads science and technology education, research and innovation to address national and global challenges.</p>
            <a href="/about" className="btn-outline mt-4">Learn More About Us</a>
          </div>
        </div>
        <div>
          <p className="text-gray-700 leading-7">We foster a vibrant academic community with modern laboratories, multidisciplinary research and strong industry linkages. Programs span engineering, business, health sciences and social sciences—preparing graduates for impactful careers.</p>
        </div>
      </div>
    </section>
  );
}

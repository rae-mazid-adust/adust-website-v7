export default function AdmissionHighlight() {
  return (
    <section className="section bg-gradient-to-r from-adust-blue to-adust-teal text-white">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-3xl font-bold">Admission at ADUST</h3>
          <p className="mt-3 opacity-90">Programs, scholarships and campus life for prospective students.</p>
          <div className="mt-6 flex gap-3">
            <a className="btn bg-white text-adust-blue" href="/admission/apply">Apply Now</a>
            <a className="btn-outline border-white text-white hover:text-adust-blue hover:bg-white" href="/admission">Explore Admission</a>
          </div>
        </div>
        <div className="card p-6 bg-white/10 border-white/20">
          <ul className="space-y-2">
            <li>• Scholarships & Waivers</li>
            <li>• Requirements (Local & International)</li>
            <li>• Tuition & Payment Procedures</li>
            <li>• Accommodation & Transport</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

const items = [
  { title: "Current UG Students", href: "/students/ug" },
  { title: "Current PG Students", href: "/students/pg" },
  { title: "Prospective Students", href: "/prospective" },
  { title: "Alumni", href: "/alumni" },
  { title: "Research Collaborators", href: "/research/collaborate" },
  { title: "Industry Partners", href: "/industry" }
];
export default function InfoCards() {
  return (
    <div className="">
      <h3 className="text-xl font-semibold mb-4">Information for:</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((i) => (
          <a key={i.title} href={i.href} className="card p-5 hover:shadow-md transition">
            <div className="flex items-center justify-between">
              <span className="font-medium">{i.title}</span>
              <span>+</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

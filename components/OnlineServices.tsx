const services = [
  { label: "Time", href: "#" },
  { label: "CT", href: "#" },
  { label: "BIIS", href: "#" },
  { label: "CASR", href: "#" },
  { label: "NB", href: "#" },
  { label: "LIB", href: "/library" },
  { label: "Mail", href: "#" },
  { label: "Team", href: "#" },
  { label: "BSFS", href: "#" }
];
export default function OnlineServices() {
  return (
    <aside className="card p-4 grid grid-cols-3 gap-3 h-max">
      {services.map((s) => (
        <a key={s.label} href={s.href} className="rounded-xl bg-gray-50 hover:bg-gray-100 border text-center p-4 text-adust-blue font-medium">{s.label}</a>
      ))}
    </aside>
  );
}

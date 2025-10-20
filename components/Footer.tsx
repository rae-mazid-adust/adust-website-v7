export default function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="container py-10 grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <h4 className="font-semibold">ADUST</h4>
          <p className="text-gray-600 mt-2">Atish Dipankar University of Science & Technology.</p>
        </div>
        <div>
          <h4 className="font-semibold">Useful Links</h4>
          <ul className="mt-2 space-y-1">
            <li><a href="/news" className="hover:underline">News</a></li>
            <li><a href="/notice" className="hover:underline">Notice</a></li>
            <li><a href="/library" className="hover:underline">Library</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Contacts</h4>
          <ul className="mt-2 space-y-1">
            <li>University Address</li>
            <li>Phone / Email</li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-4 text-xs text-gray-500 flex items-center justify-between">
          <span>© {new Date().getFullYear()} ADUST. All rights reserved.</span>
          <a href="/privacy" className="hover:underline">Privacy & Policy</a>
        </div>
      </div>
    </footer>
  );
}

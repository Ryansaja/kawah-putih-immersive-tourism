export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href="https://www.google.com/maps/search/?api=1&query=Kawah%20Putih%20Ciwidey"
        target="_blank"
        rel="noreferrer"
        className="rounded-full bg-crater-turquoise px-5 py-3 font-bold text-crater-obsidian shadow-cinematic"
      >
        Save Location
      </a>
      <a
        href="#guide"
        className="rounded-full bg-white px-4 py-2 text-sm font-bold text-crater-forest shadow"
      >
        Visitor Guide
      </a>
    </div>
  );
}

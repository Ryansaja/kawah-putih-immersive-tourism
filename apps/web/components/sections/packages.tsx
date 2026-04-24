import { CheckCircle2, MapPinned } from "lucide-react";
import { itineraries } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

export function Packages({ t }: { t: any }) {
  return (
    <section id="itinerary" className="section-pad bg-white">
      <div className="container">
        <SectionHeading
          eyebrow="Suggested Routes"
          title="Choose a rhythm for your Kawah Putih visit — not a sales package."
          description="Use these sample routes to understand how long to stay, what to see first, and how to combine Kawah Putih with nearby Ciwidey attractions."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {itineraries.map((item, index) => (
            <article
              key={item.name}
              className={`rounded-[2rem] border p-8 ${index === 1 ? "bg-crater-forest text-white shadow-cinematic" : "bg-white"}`}
            >
              <MapPinned className="h-10 w-10 text-crater-gold" />
              <h3 className="mt-6 font-serif text-3xl font-bold">{item.name}</h3>
              <p className="mt-4 text-xl font-black text-crater-gold">{item.duration}</p>
              <p className="mt-2 text-sm opacity-70">Cocok untuk: {item.bestFor}</p>
              <ul className="mt-7 space-y-3">
                {item.stops.map((stop) => (
                  <li key={stop} className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-crater-turquoise" />
                    {stop}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8 w-full" variant={index === 1 ? "gold" : "forest"}>
                <a href="https://www.google.com/maps/search/?api=1&query=Kawah%20Putih%20Ciwidey" target="_blank" rel="noreferrer">
                  {t.book}
                </a>
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  return (
    <section className="section-pad bg-crater-forest text-white">
      <div className="container grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.3em] text-crater-gold">Travel Notes & Community</p>
          <h2 className="mt-4 font-serif text-5xl font-bold">Join travelers who care about Ciwidey’s nature.</h2>
          <p className="mt-5 text-white/70">
            Get seasonal travel notes, weather timing tips, conservation reminders, and a free Kawah Putih visitor checklist.
          </p>
        </div>
        <form className="rounded-[2rem] border border-white/15 bg-white/10 p-6">
          <Input type="email" placeholder="you@example.com" />
          <Button className="mt-4 w-full" variant="gold">Get Free Visitor Checklist</Button>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl bg-black/25 p-5">Instagram reference: official tourism / Perhutani posts</div>
            <div className="rounded-2xl bg-black/25 p-5">Short video embed placeholder for travel atmosphere</div>
          </div>
        </form>
      </div>
    </section>
  );
}

export function Footer({ locale }: { locale: string }) {
  return (
    <footer className="bg-crater-obsidian py-12 text-white">
      <div className="container grid gap-8 md:grid-cols-4">
        <div>
          <h3 className="font-serif text-3xl font-bold">Kawah Putih</h3>
          <p className="mt-4 text-white/60">Jaga Alam, Jaga Warisan.</p>
        </div>
        <div>
          <b>Quick Links</b>
          <p className="mt-3 text-white/60">Guide · Tickets · Route · Photography · FAQ</p>
        </div>
        <div>
          <b>Official Info</b>
          <p className="mt-3 text-white/60">Managed by Perhutani. Emergency: 112 / local ranger post.</p>
        </div>
        <div>
          <b>Language</b>
          <p className="mt-3 text-white/60">🇮🇩 Indonesia | 🇺🇸 English | 🇨🇳 中文 | 🇯🇵 日本語</p>
          <p className="mt-2 text-xs text-white/40">Current: {locale}</p>
        </div>
      </div>
    </footer>
  );
}

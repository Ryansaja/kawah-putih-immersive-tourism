import { Binoculars, Camera, Car, Clock, CloudFog, Compass, MapPin, Mountain, ShieldCheck, Soup, Sprout, Sun, Ticket, Trees, Waves } from "lucide-react";
export const heroImage = "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=2200&q=85";
export const quickInfo = [{ icon: MapPin, label: "Lokasi", value: "Ciwidey, Bandung" }, { icon: Mountain, label: "Altitude", value: "±2.430 mdpl" }, { icon: Clock, label: "Jam buka", value: "07.00 - 17.00 WIB" }, { icon: Ticket, label: "Tiket", value: "Rp35k / Rp150k" }];
export const gallery = [
 { category: "Sunrise", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80", caption: "Golden mist over the crater rim", credit: "Travel Archive" },
 { category: "Foggy Morning", src: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=900&q=80", caption: "Fog rolling through volcanic white ground", credit: "Ciwidey Lens" },
 { category: "Lake Colors", src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80", caption: "Turquoise water after clear weather", credit: "Nusantara Visuals" },
 { category: "Flora & Fauna", src: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80", caption: "Pine forest managed by Perhutani", credit: "Forest Story" },
 { category: "Aerial View", src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1100&q=80", caption: "High perspective across crater textures", credit: "Drone West Java" },
 { category: "Night Photography", src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80", caption: "Cold mountain night sky", credit: "Bandung Astro" }
];
export const colors = [{ name: "Turquoise", color: "#35D1C8", note: "Cerah setelah hujan ringan / langit terbuka" }, { name: "Volcanic White", color: "#F6F4EA", note: "Kabut tebal dan pantulan tanah belerang" }, { name: "Misty Grey", color: "#8B9999", note: "Awan rendah dan visibilitas pendek" }, { name: "Sulfur Green", color: "#8ECF9E", note: "Mineral aktif dan cahaya pagi" }];
export const experiences = [
 { icon: Waves, title: "The Crater Lake", desc: "Dekati danau belerang berwarna turkuois dengan tanah putih vulkanik yang terasa seperti lanskap planet lain." },
 { icon: Trees, title: "Pine Forest Trail", desc: "Masuk melalui hutan Perhutani yang sejuk, aroma pinus, dan udara pegunungan Ciwidey." },
 { icon: Sun, title: "Sunrise Photography", desc: "Kabut pagi, cahaya emas, dan siluet kawah menjadi momen terbaik untuk foto dramatis." },
 { icon: Soup, title: "Local Culinary", desc: "Hangatkan badan dengan bandrek, jagung bakar, dan kunjungi kebun stroberi sekitar Ciwidey." }
];
export const guideTabs = [
 { id: "route", title: "Getting There", icon: Car, body: "Dari pusat Bandung ±50 km / 2-2,5 jam via Soreang - Ciwidey. Pilihan: mobil pribadi, motor, travel agent, atau ojek lokal dari area parkir. Google Maps: Kawah Putih Ciwidey." },
 { id: "ticket", title: "Ticket & Entry", icon: Ticket, body: "Tiket lokal Rp35.000, wisatawan asing Rp150.000. Siapkan biaya parkir dan shuttle/ontang-anting di area Perhutani. Bawa uang tunai karena sinyal dan pembayaran digital tidak selalu stabil." },
 { id: "time", title: "Best Time", icon: CloudFog, body: "Jam terbaik 06.00-09.00 untuk kabut dan cahaya lembut. Musim kemarau memberi warna danau lebih jelas; musim hujan memberi suasana kabut dramatis." },
 { id: "bring", title: "What to Bring", icon: Binoculars, body: "Jaket hangat, masker untuk aroma belerang, kamera, power bank, sepatu nyaman, jas hujan tipis, dan uang tunai." },
 { id: "rules", title: "Rules", icon: ShieldCheck, body: "Jangan melewati batas aman, jangan membuang sampah, hormati zona konservasi, ikuti arahan petugas Perhutani, dan batasi durasi dekat danau bila aroma belerang kuat." }
];
export const nearby = [
 { name: "Situ Patenggang", distance: "6 km", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80", desc: "Danau romantis dengan pulau kecil dan panorama teh Rancabali." },
 { name: "Ranca Upas", distance: "4 km", image: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=900&q=80", desc: "Campground, udara dingin, dan area penangkaran rusa." },
 { name: "Kebun Stroberi Ciwidey", distance: "10 km", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80", desc: "Petik stroberi segar dan kuliner keluarga." },
 { name: "Cimanggu Hot Spring", distance: "12 km", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80", desc: "Pemandian air panas untuk relaksasi setelah udara dingin kawah." },
 { name: "Teh Rancabali", distance: "5 km", image: "https://images.unsplash.com/photo-1523920290228-4f321a939b4c?auto=format&fit=crop&w=900&q=80", desc: "Hamparan kebun teh hijau dengan jalur foto sinematik." }
];
export const packages = [
 { name: "Day Trip", price: "Rp 250.000/pax", duration: "8 jam", group: "2-6 orang", includes: ["Transport Bandung-Ciwidey", "Tiket masuk", "Local guide", "Air mineral"] },
 { name: "Full Day Ciwidey Tour", price: "Rp 450.000/pax", duration: "11 jam", group: "2-8 orang", includes: ["Kawah Putih", "Situ Patenggang", "Ranca Upas", "Dokumentasi basic"] },
 { name: "Sunrise Photography Tour", price: "Rp 350.000/pax", duration: "5 jam", group: "2-4 orang", includes: ["Early pickup", "Spot foto terbaik", "Photo mentor", "Bandrek hangat"] }
];
export const reviews = [
 { name: "Dewi Anggraini", date: "Jan 2025", rating: 5, tag: "Family trip", text: "Kabut paginya benar-benar magis. Anak-anak suka naik ontang-anting dan foto di area putihnya bagus sekali." },
 { name: "Michael Tan", date: "Aug 2025", rating: 5, tag: "Sunrise", text: "A cinematic place. Come early, bring a jacket, and be ready for sulfur smell near the lake." },
 { name: "Yuki Sato", date: "Sep 2025", rating: 4, tag: "Solo traveler", text: "Beautiful crater and forest road. The color of the lake changed while I was there." }
];
export const articles = ["Complete Guide: Kawah Putih from Bandung 2025", "Best Time to Visit Kawah Putih: Month by Month", "Kawah Putih Photography Guide: Pro Tips"];
export const faqs = ["Berapa harga tiket Kawah Putih?", "Jam buka Kawah Putih?", "Apakah bisa sunrise?", "Apakah aman untuk anak-anak?", "Apa perlu masker?", "Berapa lama dari Bandung?", "Kapan danau berwarna biru?", "Apakah drone boleh?", "Apakah ada shuttle?", "Apa wisata terdekat?"];

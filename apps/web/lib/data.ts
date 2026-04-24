import { Binoculars, Camera, Car, Clock, CloudFog, Compass, MapPin, Mountain, ShieldCheck, Soup, Sprout, Sun, Ticket, Trees, Waves } from "lucide-react";

export const imageCredits = "Images sourced from Wikimedia Commons / Creative Commons where available. Replace with official Perhutani or tourism board assets before final production launch.";
export const heroImage = "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/A_view_of_Kawah_Putih_%28White_Crater_Lake%29_-_Bandung%2C_Indonesia%2C_2022-04-22.jpg/1920px-A_view_of_Kawah_Putih_%28White_Crater_Lake%29_-_Bandung%2C_Indonesia%2C_2022-04-22.jpg";

export const quickInfo = [
  { icon: MapPin, label: "Lokasi", value: "Ciwidey, Bandung" },
  { icon: Mountain, label: "Altitude", value: "±2.430 mdpl" },
  { icon: Clock, label: "Jam buka", value: "07.00 - 17.00 WIB" },
  { icon: Ticket, label: "Tiket", value: "Rp35k / Rp150k" }
];

export const gallery = [
  { category: "Danau Kawah", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/A_view_of_Kawah_Putih_%28White_Crater_Lake%29_-_Bandung%2C_Indonesia%2C_2022-04-22.jpg/1280px-A_view_of_Kawah_Putih_%28White_Crater_Lake%29_-_Bandung%2C_Indonesia%2C_2022-04-22.jpg", caption: "Pemandangan danau Kawah Putih dari tepi kawah", credit: "Wikimedia Commons · CC BY-SA 4.0" },
  { category: "Tanah Belerang", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Kawah_Putih.jpg/1280px-Kawah_Putih.jpg", caption: "Kontras tanah putih vulkanik dan air kawah", credit: "Wikimedia Commons · CC BY-SA 4.0" },
  { category: "Ciwidey", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Kawah_Putih_Ciwidey.jpg/1280px-Kawah_Putih_Ciwidey.jpg", caption: "Lanskap Kawah Putih Ciwidey yang dikelilingi pegunungan", credit: "Wikimedia Commons · CC BY-SA 4.0" },
  { category: "Biru Turkuois", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Kawah_putih_berwarna_biru.jpg/1280px-Kawah_putih_berwarna_biru.jpg", caption: "Warna biru-turkuois ketika cahaya dan cuaca mendukung", credit: "Wikimedia Commons · CC BY-SA 4.0" },
  { category: "Jalan Hutan", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Road_to_Kawah_Putih.jpg/1280px-Road_to_Kawah_Putih.jpg", caption: "Jalur menuju Kawah Putih melewati hutan pegunungan", credit: "Wikimedia Commons · CC BY-SA 4.0" },
  { category: "Kawah Klasik", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Kawah_Putih_Bandung.jpg/1280px-Kawah_Putih_Bandung.jpg", caption: "Sudut populer untuk melihat permukaan danau dan kabut", credit: "Wikimedia Commons · CC BY-SA 4.0" }
];

export const colors = [
  { name: "Turquoise", color: "#35D1C8", note: "Cerah setelah hujan ringan / langit terbuka" },
  { name: "Volcanic White", color: "#F6F4EA", note: "Kabut tebal dan pantulan tanah belerang" },
  { name: "Misty Grey", color: "#8B9999", note: "Awan rendah dan visibilitas pendek" },
  { name: "Sulfur Green", color: "#8ECF9E", note: "Mineral aktif dan cahaya pagi" }
];

export const experiences = [
  { icon: Waves, title: "Danau Kawah", desc: "Saksikan danau belerang dari area aman: airnya dapat berubah dari turkuois, putih susu, hingga abu-abu sesuai cuaca dan kandungan mineral." },
  { icon: Trees, title: "Hutan Pegunungan", desc: "Perjalanan masuk melewati kawasan Perhutani yang sejuk, berkabut, dan dipenuhi aroma pinus khas dataran tinggi Ciwidey." },
  { icon: Sun, title: "Kabut Pagi", desc: "Datang lebih awal untuk suasana paling dramatis: kabut bergerak pelan di atas kawah, cahaya lembut, dan udara sangat dingin." },
  { icon: Soup, title: "Rasa Ciwidey", desc: "Lengkapi kunjungan dengan bandrek hangat, jagung bakar, stroberi lokal, dan kebun teh di sekitar rute wisata." }
];

export const guideTabs = [
  { id: "route", title: "Rute ke Sana", icon: Car, body: "Dari pusat Bandung ±50 km / 2-2,5 jam via Soreang - Ciwidey. Pilihan paling nyaman adalah kendaraan pribadi atau sewa mobil. Pengunjung juga bisa menggunakan travel agent lokal atau ojek dari area tertentu." },
  { id: "ticket", title: "Tiket & Masuk", icon: Ticket, body: "Informasi umum: tiket lokal sekitar Rp35.000 dan wisatawan asing sekitar Rp150.000. Siapkan biaya parkir dan shuttle/ontang-anting di area Perhutani. Harga dapat berubah, cek kanal resmi sebelum berangkat." },
  { id: "time", title: "Waktu Terbaik", icon: CloudFog, body: "Pagi hari 07.00-09.00 biasanya paling menarik untuk kabut dan cahaya lembut. Musim kemarau cenderung memberi warna danau lebih jelas; musim hujan memberi suasana kabut yang lebih tebal." },
  { id: "bring", title: "Yang Dibawa", icon: Binoculars, body: "Jaket hangat, masker untuk aroma belerang, kamera, power bank, sepatu nyaman, jas hujan tipis, dan uang tunai. Suhu bisa terasa jauh lebih dingin dari Bandung kota." },
  { id: "rules", title: "Etika Alam", icon: ShieldCheck, body: "Jangan melewati batas aman, jangan membuang sampah, hormati zona konservasi, ikuti arahan petugas Perhutani, dan batasi durasi dekat danau bila aroma belerang kuat." }
];

export const nearby = [
  { name: "Situ Patenggang", distance: "±6 km", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Situ_Patenggang_030111_0215.JPG/1280px-Situ_Patenggang_030111_0215.JPG", desc: "Danau ikonik Ciwidey dengan panorama perkebunan teh dan suasana tenang." },
  { name: "Ranca Upas", distance: "±4 km", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Ranca_Upas%2C_Bandung.jpg/1280px-Ranca_Upas%2C_Bandung.jpg", desc: "Kawasan camping dan penangkaran rusa yang populer untuk keluarga." },
  { name: "Kebun Stroberi Ciwidey", distance: "±10 km", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80", desc: "Aktivitas petik stroberi dan kuliner ringan khas dataran tinggi." },
  { name: "Cimanggu Hot Spring", distance: "±12 km", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80", desc: "Pemandian air panas untuk relaksasi setelah udara dingin kawah." },
  { name: "Perkebunan Teh Rancabali", distance: "±5 km", image: "https://images.unsplash.com/photo-1523920290228-4f321a939b4c?auto=format&fit=crop&w=900&q=80", desc: "Hamparan kebun teh hijau di rute Ciwidey yang cocok untuk berhenti sejenak." }
];

export const itineraries = [
  { name: "Kunjungan Singkat", duration: "2-3 jam", bestFor: "Traveler yang hanya ingin melihat kawah utama", stops: ["Gerbang Kawah Putih", "Shuttle/ontang-anting", "Viewpoint danau", "Foto area tanah putih"] },
  { name: "Rute Santai Ciwidey", duration: "1 hari", bestFor: "Keluarga dan first-time visitor", stops: ["Kawah Putih", "Situ Patenggang", "Kebun teh", "Kuliner bandrek/stroberi"] },
  { name: "Pagi Fotografi", duration: "07.00-10.00", bestFor: "Pemburu kabut dan foto atmosferik", stops: ["Datang saat buka", "Danau utama", "Foreground sulfur ground", "Jalan hutan menuju keluar"] }
];

export const reviews = [
  { name: "Dewi Anggraini", date: "Jan 2025", rating: 5, tag: "Family trip", text: "Kabut paginya benar-benar magis. Anak-anak suka naik ontang-anting dan foto di area putihnya bagus sekali." },
  { name: "Michael Tan", date: "Aug 2025", rating: 5, tag: "Sunrise", text: "A cinematic place. Come early, bring a jacket, and be ready for sulfur smell near the lake." },
  { name: "Yuki Sato", date: "Sep 2025", rating: 4, tag: "Solo traveler", text: "Beautiful crater and forest road. The color of the lake changed while I was there." }
];

export const articles = ["Complete Guide: Kawah Putih from Bandung 2025", "Best Time to Visit Kawah Putih: Month by Month", "Kawah Putih Photography Guide: Pro Tips"];
export const faqs = ["Berapa harga tiket Kawah Putih?", "Jam buka Kawah Putih?", "Apakah bisa sunrise?", "Apakah aman untuk anak-anak?", "Apa perlu masker?", "Berapa lama dari Bandung?", "Kapan danau berwarna biru?", "Apakah drone boleh?", "Apakah ada shuttle?", "Apa wisata terdekat?"];

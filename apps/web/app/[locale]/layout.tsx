import { notFound } from "next/navigation";
const locales = ["id", "en", "zh", "ja"];
export function generateStaticParams(){ return locales.map(locale => ({ locale })); }
export default function LocaleLayout({ children, params }: { children: React.ReactNode; params: { locale: string } }){ if(!locales.includes(params.locale)) notFound(); return children; }

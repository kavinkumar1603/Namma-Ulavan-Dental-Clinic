import Link from "next/link";
import Image from "next/image";
import { Clock3, MapPin, Phone } from "lucide-react";
import { APP_ROUTES } from "@/app/navigation/routes";

const Footer: React.FC = () => (
  <footer className="border-t border-clinic-gold/25 bg-clinic-dark py-16 text-white">
    <div className="container mx-auto grid gap-12 px-6 md:grid-cols-2 lg:grid-cols-4">
      <div className="space-y-5 lg:col-span-2">
        <Link href={APP_ROUTES.home} className="inline-flex items-center gap-3.5 text-xl font-bold leading-snug">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-clinic-gold/35 bg-white shadow-sm">
            <Image
              src="/clinic-logo.jpg"
              alt="Namma Ulavan Dental Clinic logo"
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
          <span>
            Namma Ulavan Dental Clinic
            <br />
            <span className="text-clinic-pale">&amp; Advanced Implant Centre</span>
          </span>
        </Link>
        <p className="max-w-lg leading-relaxed text-slate-300">Dental care for every smile, led by Dr. S. Manoj. Open 24 hours for routine care and dental emergencies.</p>
        <p className="text-sm font-bold text-clinic-gold">Kallimandayam · Thoppampatti · Tamil Nadu</p>
      </div>
      <div><h2 className="mb-5 text-lg font-bold">Explore</h2><ul className="space-y-3 text-slate-300"><li><Link href={APP_ROUTES.aboutUs} className="transition-colors hover:text-clinic-pale">About the clinic</Link></li><li><Link href={APP_ROUTES.services} className="transition-colors hover:text-clinic-pale">Dental services</Link></li><li><Link href={APP_ROUTES.contact} className="transition-colors hover:text-clinic-pale">Contact &amp; locations</Link></li></ul></div>
      <div className="space-y-5"><h2 className="text-lg font-bold">Visit or call</h2><a className="flex items-start gap-3 text-slate-300 transition-colors hover:text-clinic-pale" href="tel:08248868169"><Phone size={19} className="mt-0.5 shrink-0 text-clinic-pale" />82488 68169</a><p className="flex items-center gap-3 text-slate-300"><Clock3 size={19} className="shrink-0 text-clinic-pale" />Open 24 hours, every day</p><p className="flex items-start gap-3 text-slate-300"><MapPin size={19} className="mt-0.5 shrink-0 text-clinic-pale" /><span>Kallimandayam &amp; Thoppampatti</span></p></div>
    </div>
    <div className="container mx-auto mt-12 border-t border-white/10 px-6 pt-7 text-sm text-slate-400"><p>© {new Date().getFullYear()} Namma Ulavan Dental Clinic &amp; Advanced Implant Centre</p></div>
  </footer>
);

export default Footer;

import Link from "next/link";
import { Clock3, MapPin, Phone } from "lucide-react";

const WhyUs: React.FC = () => (
  <section className="bg-white py-24 md:py-32">
    <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-2 lg:items-center">
      <div>
        <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-mano-primary">Visit Namma Ulavan</p>
        <h2 className="font-serif text-4xl font-bold leading-tight text-slate-950 md:text-5xl">Here for your dental care, day or night.</h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">Both clinics are open 24 hours, Monday through Sunday, for routine care and dental emergencies. Call ahead and our team will help guide you.</p>
        <a
          href="tel:08248868169"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-mano-primary px-8 py-4 font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-mano-accent hover:shadow-md"
        >
          <Phone size={19} />82488 68169
        </a>
      </div>
      <div className="grid gap-5">
        <article className="rounded-3xl border border-slate-200/70 bg-mano-bg p-7 shadow-sm transition-all duration-300 hover:border-clinic-primary/30 hover:shadow-md">
          <div className="flex items-center gap-3 text-mano-primary"><MapPin size={22} /><h3 className="text-xl font-bold text-slate-900">Kallimandayam</h3></div>
          <p className="mt-3 text-slate-600">KR Complex, near Bus Stand, Kallimandayam, Tamil Nadu 624616</p>
        </article>
        <article className="rounded-3xl border border-slate-200/70 bg-mano-bg p-7 shadow-sm transition-all duration-300 hover:border-clinic-primary/30 hover:shadow-md">
          <div className="flex items-center gap-3 text-mano-primary"><MapPin size={22} /><h3 className="text-xl font-bold text-slate-900">Thoppampatti</h3></div>
          <p className="mt-3 text-slate-600">HGGH+3QM, Palani – Thoppampatti – Dharapuram Rd, Thoppampatti, Tamil Nadu 624617</p>
        </article>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="inline-flex items-center gap-2 rounded-full bg-clinic-primary/10 px-4 py-2 text-sm font-bold text-mano-primary"><Clock3 size={18} />Open 24 hours · Monday–Sunday</p>
          <Link href="/contact" className="text-sm font-bold text-slate-700 underline underline-offset-4 transition-colors hover:text-mano-primary">View contact details</Link>
        </div>
      </div>
    </div>
  </section>
);

export default WhyUs;

import { Clock3, MapPin, Phone } from "lucide-react";

const LOCATIONS = [
  { name: "Kallimandayam", address: "KR Complex, near Bus Stand, Kallimandayam, Tamil Nadu 624616" },
  { name: "Thoppampatti", address: "HGGH+3QM, Palani – Thoppampatti – Dharapuram Rd, Thoppampatti, Tamil Nadu 624617" },
] as const;

const ContactDetails: React.FC = () => (
  <div className="mx-auto max-w-5xl space-y-12">
    <div className="max-w-2xl space-y-5"><p className="text-xs font-black uppercase tracking-[0.2em] text-mano-primary">Contact & locations</p><h1 className="text-4xl font-bold text-mano-dark md:text-5xl">We’re here whenever you need us.</h1><p className="text-lg leading-relaxed text-mano-grey">Call Namma Ulavan Dental Clinic &amp; Advanced Implant Centre for dental care and 24-hour emergency support. Led by Dr. S. Manoj.</p></div>
    <a href="tel:08248868169" className="inline-flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm"><span className="rounded-xl bg-mano-primary p-3 text-white"><Phone size={23} /></span><span><span className="block text-xs font-bold uppercase tracking-widest text-mano-grey">Call us anytime</span><span className="mt-1 block text-xl font-bold text-slate-900">82488 68169</span></span></a>
    <div className="grid gap-6 md:grid-cols-2">{LOCATIONS.map(location => <article key={location.name} className="rounded-3xl border border-slate-100 bg-white p-8"><div className="flex items-center gap-3"><MapPin className="text-mano-primary" /><h2 className="text-2xl font-bold text-slate-900">{location.name}</h2></div><address className="mt-4 not-italic leading-relaxed text-slate-600">{location.address}</address><p className="mt-5 flex items-center gap-2 text-sm font-semibold text-mano-primary"><Clock3 size={17} />Open 24 hours, Monday–Sunday</p></article>)}</div>
  </div>
);

export default ContactDetails;

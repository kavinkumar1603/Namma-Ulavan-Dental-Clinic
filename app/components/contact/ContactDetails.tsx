import { Clock3, MapPin, Phone } from "lucide-react";

const LOCATIONS = [
  { name: "Kallimandayam", address: "KR Complex, near Bus Stand, Kallimandayam, Tamil Nadu 624616" },
  { name: "Thoppampatti", address: "HGGH+3QM, Palani – Thoppampatti – Dharapuram Rd, Thoppampatti, Tamil Nadu 624617" },
] as const;

const ContactDetails: React.FC = () => (
  <div className="space-y-5">
    <a
      href="tel:08248868169"
      className="flex items-center gap-4 rounded-3xl bg-clinic-dark p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
    >
      <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-clinic-primary text-white">
        <Phone size={24} />
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-clinic-pale">
          24/7 Emergency &amp; Appointments
        </span>
        <span className="mt-1 block text-2xl font-bold tracking-tight">82488 68169</span>
      </span>
    </a>

    <div className="grid gap-6 md:grid-cols-2">
      {LOCATIONS.map((location) => (
        <article
          key={location.name}
          className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:border-clinic-primary/30 hover:shadow-md"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-clinic-primary/10 text-mano-primary">
              <MapPin size={20} />
            </span>
            <h2 className="text-xl font-bold text-slate-900">{location.name}</h2>
          </div>
          <address className="mt-4 not-italic text-sm leading-relaxed text-slate-600">
            {location.address}
          </address>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-mano-primary">
            <Clock3 size={14} />
            Open 24 hours · Monday–Sunday
          </p>
        </article>
      ))}
    </div>
  </div>
);

export default ContactDetails;

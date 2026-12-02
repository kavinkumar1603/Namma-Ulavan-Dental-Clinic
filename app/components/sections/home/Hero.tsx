import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock3, MapPin, Phone } from "lucide-react";

const Hero: React.FC = () => (
  <section className="relative flex min-h-dvh items-center overflow-hidden bg-[#0d2222] pb-16 pt-28 text-white md:pb-20 md:pt-32">
    <div className="pointer-events-none absolute -right-24 top-8 h-[28rem] w-[28rem] rounded-full bg-clinic-primary/20 blur-[130px]" />
    <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-clinic-gold/10 blur-[120px]" />
    <div className="container relative mx-auto grid items-center gap-14 px-6 lg:grid-cols-2 lg:px-12">
      <div className="max-w-2xl space-y-8">
        <p className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-clinic-pale backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-clinic-gold" />
          Namma Ulavan Dental Clinic &amp; Advanced Implant Centre
        </p>
        <h1 className="font-serif text-5xl font-bold leading-[1.06] tracking-tight text-white md:text-7xl">
          Complete dental care, around the clock.
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-slate-300">
          Led by Dr. S. Manoj, we provide compassionate dental care and advanced implant treatments at our Kallimandayam and Thoppampatti clinics.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href="tel:08248868169"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-clinic-primary px-8 py-4 font-bold shadow-[0_12px_30px_-8px_rgba(22,169,174,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-clinic-accent"
          >
            <Phone size={19} />
            Call 82488 68169
          </a>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-white/25 bg-white/5 px-8 py-4 font-bold backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-clinic-pale/50 hover:bg-white/10"
          >
            Explore services <ArrowRight size={19} />
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-sm font-semibold text-clinic-pale">
          <span className="inline-flex items-center gap-2">
            <Clock3 size={18} className="text-clinic-gold" /> Open 24 hours, every day
          </span>
          <span className="text-white/30">•</span>
          <span className="text-slate-300">Emergency &amp; Implant Specialists</span>
        </div>
      </div>
      <div className="group relative flex min-h-88 items-end overflow-hidden rounded-[2.5rem] border border-white/15 p-8 shadow-2xl ring-1 ring-clinic-gold/20 md:min-h-[32rem] md:p-12">
        <Image
          src="/clinic/treatment-room.webp"
          alt="Namma Ulavan Dental Clinic treatment room"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0d2222]/95 via-[#0d2222]/40 to-[#0d2222]/15" />
        <div className="absolute right-8 top-8 rounded-2xl border border-clinic-gold/30 bg-[#0d2222]/80 px-5 py-4 backdrop-blur-md shadow-lg">
          <span className="block text-3xl font-black text-clinic-pale md:text-4xl">24/7</span>
          <span className="mt-1 block text-[11px] font-bold uppercase tracking-widest text-white/85">Dental emergency care</span>
        </div>
        <div className="relative max-w-md space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-clinic-gold">Care close to home</span>
          <h2 className="font-serif text-3xl font-bold md:text-4xl">Two locations. One caring team.</h2>
          <p className="flex items-start gap-2 text-slate-200"><MapPin size={19} className="mt-1 shrink-0 text-clinic-pale" />Kallimandayam &amp; Thoppampatti, Tamil Nadu</p>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;

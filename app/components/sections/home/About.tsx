import Image from "next/image";
import { Clock3, HeartPulse, MapPin, Stethoscope } from "lucide-react";

const POINTS = [
  { icon: Stethoscope, title: "Led by Dr. S. Manoj", text: "Personal, professional dental care for every stage of life." },
  { icon: Clock3, title: "Open 24 hours", text: "Round-the-clock support for urgent dental needs, every day." },
  { icon: MapPin, title: "Two local clinics", text: "Visit us in Kallimandayam or Thoppampatti, Tamil Nadu." },
  { icon: HeartPulse, title: "Care for the whole family", text: "From preventive checkups and pediatric care to implants and smile design." },
] as const;

const CLINIC_GALLERY = [
  {
    src: "/clinic/reception-lounge.webp",
    alt: "Namma Ulavan Dental Clinic reception desk and waiting lounge",
    title: "Reception & Waiting Lounge",
    caption: "Welcoming check-in desk and comfortable patient seating",
  },
  {
    src: "/clinic/treatment-room.webp",
    alt: "Modern dental operatory room with dental chair and overhead light",
    title: "Modern Dental Operatory",
    caption: "Equipped for gentle procedures and advanced dental implants",
  },
  {
    src: "/clinic/consultation-suite.webp",
    alt: "Dr. S. Manoj consultation desk and dental treatment suite",
    title: "Doctor Consultation Suite",
    caption: "One-on-one diagnosis and personalized treatment planning",
  },
] as const;

const About: React.FC = () => (
  <section id="about" className="bg-white py-24 md:py-32">
    <div className="container mx-auto px-6">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-mano-primary">About our clinic</p>
        <h2 className="font-serif text-4xl font-bold leading-tight text-slate-950 md:text-5xl">A healthier smile, with care you can count on.</h2>
        <p className="mt-6 text-lg leading-relaxed text-slate-600">Namma Ulavan Dental Clinic &amp; Advanced Implant Centre brings modern dental treatment and a welcoming approach to the communities of Kallimandayam and Thoppampatti.</p>
      </div>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {POINTS.map(({ icon: Icon, title, text }) => (
          <article key={title} className="group rounded-3xl border border-slate-100 bg-slate-50/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-clinic-primary/30 hover:bg-white hover:shadow-lg">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-clinic-primary/10 text-mano-primary transition-colors group-hover:bg-clinic-primary group-hover:text-white">
              <Icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">{title}</h3>
            <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
          </article>
        ))}
      </div>
      <div className="mt-16 grid gap-7 md:grid-cols-3">
        {CLINIC_GALLERY.map((photo) => (
          <figure key={photo.src} className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative aspect-square w-full overflow-hidden">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <figcaption className="border-t border-slate-100 p-6">
              <h3 className="text-lg font-bold text-slate-900">{photo.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{photo.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default About;

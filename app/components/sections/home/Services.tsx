import { ArrowUpRight, HeartPulse, ShieldCheck, Sparkles } from "lucide-react";
import { SERVICE_CATALOG } from "@/app/data/services";

const ICONS = [HeartPulse, ShieldCheck, Sparkles] as const;

const Services: React.FC = () => (
  <section className="bg-mano-bg py-24 md:py-32">
    <div className="container mx-auto px-6">
      <div className="mb-14 max-w-3xl">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-mano-primary">Our dental services</p>
        <h2 className="font-serif text-4xl font-bold leading-tight text-slate-950 md:text-5xl">Care for every smile and every need.</h2>
        <p className="mt-5 text-lg leading-relaxed text-mano-grey">From routine checkups and children’s dentistry to advanced implants and emergency treatment.</p>
      </div>
      <div className="grid gap-7 lg:grid-cols-3">
        {SERVICE_CATALOG.map((service, index) => {
          const Icon = ICONS[index];
          return (
            <article
              key={service.key}
              className="group flex flex-col rounded-[2rem] border border-slate-200/70 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-clinic-primary/35 hover:shadow-xl md:p-10"
            >
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-clinic-primary/10 text-mano-primary transition-colors duration-300 group-hover:bg-clinic-primary group-hover:text-white">
                <Icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-950">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-mano-grey">{service.desc}</p>
              <ul className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                {service.treatments.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-medium text-slate-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clinic-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="tel:08248868169"
                className="mt-auto inline-flex items-center gap-2 pt-8 font-bold text-mano-primary transition-colors group-hover:text-clinic-accent"
              >
                Call to learn more <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Services;

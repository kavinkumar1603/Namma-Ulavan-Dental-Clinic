import ContactDetails from "@/app/components/contact/ContactDetails";

const ContactPage = () => (
  <main className="pt-24">
    <section className="bg-mano-bg py-16 md:py-24">
      <div className="container mx-auto max-w-5xl px-6">
        <div className="mb-10 max-w-2xl space-y-4">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-mano-primary">
            Contact &amp; locations
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-mano-dark md:text-5xl">
            We’re here whenever you need us.
          </h1>
          <p className="text-lg leading-relaxed text-mano-grey">
            Call Namma Ulavan Dental Clinic &amp; Advanced Implant Centre for dental care and 24-hour emergency support. Led by Dr. S. Manoj.
          </p>
        </div>

        <ContactDetails />
      </div>
    </section>
  </main>
);

export default ContactPage;

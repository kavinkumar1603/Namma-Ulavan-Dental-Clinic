import { Services } from "@/app/components/sections/home";
import PageHero from "@/app/components/shared/PageHero";

const ServicesPage = () => {
  return (
    <main className="pt-24">
      <PageHero
        title="Dental Services"
        description="Preventive, restorative, surgical, implant, and cosmetic dental care in Kallimandayam and Thoppampatti."
        variant="brand"
      />
      <Services />
    </main>
  );
};

export default ServicesPage;
import { ServicesGrid } from "./ServicesGrid";
import { SectionHeading } from "./ui";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y bg-paper">
      <div className="shell">
        <SectionHeading
          id="services-title"
          eyebrow="What we do"
          title="Complete septic solutions for your property"
          intro="Professional septic services designed to keep your property’s wastewater system operating safely and reliably."
        />

        <ServicesGrid />
      </div>
    </section>
  );
}

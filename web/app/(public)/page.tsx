import Hero from "@/components/public/Hero";
import ServicesPreview from "@/components/public/ServicesPreview";
import FeaturedProjects from "@/components/public/FeaturedProjects";
import WhyChooseUs from "@/components/public/WhyChooseUs";
import ProcessSection from "@/components/public/ProcessSection";
import Testimonials from "@/components/public/Testimonials";
import CTASection from "@/components/public/CTASection";
import {
  getSettings,
  getServices,
  getProjects,
  getTestimonials,
} from "@/lib/api";

export default async function HomePage() {
  const [settings, services, projects, testimonials] = await Promise.all([
    getSettings(),
    getServices(),
    getProjects(),
    getTestimonials(),
  ]);

  return (
    <>
      <Hero settings={settings} />
      <ServicesPreview services={services} />
      <FeaturedProjects projects={projects} />
      <WhyChooseUs settings={settings} />
      <ProcessSection settings={settings} />
      <Testimonials items={testimonials} />
      <CTASection settings={settings} />
    </>
  );
}

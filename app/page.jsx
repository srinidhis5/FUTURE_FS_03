import Hero from "@/components/Hero";
import About from "@/components/About";
import WhyUs from "@/components/WhyUs";
import MenuPreview from "@/components/MenuPreview";
import CustomOrderSection from "@/components/CustomOrderSection";
import FAQ from "@/components/FAQ";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <WhyUs />
      <MenuPreview />
      <CustomOrderSection />
      <FAQ />
    </>
  );
}

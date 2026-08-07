import CollectionSection from "@/components/collection";
import ContactSection from "@/components/contact";
import Footer from "@/components/footer";
import HeroSection from "@/components/Hero_Section";
import IngredientSection from "@/components/ingredient_section";
import StorySection from "@/components/story_section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StorySection />
      <IngredientSection />
      <CollectionSection />
      <ContactSection />
      <Footer />
    </>
  );
}

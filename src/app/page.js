import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import PopularCategories from "@/components/home/PopularCategories";

export default function Home() {
  return (
    <div>
      <Hero></Hero>
      <PopularCategories></PopularCategories>
      <HowItWorks></HowItWorks>
    </div>
  );
}

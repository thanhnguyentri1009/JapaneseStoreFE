import BestSellers from "./sections/BestSellers";
import CategorySection from "./sections/CategorySection";
import Hero from "./sections/Hero";
import PromoBar from "./sections/PromoBar";
import TrustSection from "./sections/TrustSection";


export default function Home() {
  return (
    <>
      <Hero />
      <CategorySection />
      <BestSellers />
      <PromoBar />
      <TrustSection />
    </>
  );
}

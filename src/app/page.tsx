import BestCompany from "@/components/BestCompany/BestCompany";
import BookBike from "@/components/BookBike/BookBike";
import ContainerCards from "@/components/Cards/ContainerCards";
import Explore from "@/components/Explore/Explore";
import HappyCustomers from "@/components/HappyCostumer/HappyCostumer";
import Hero from "@/components/Hero/Hero";
import MostPopular from "@/components/MostPopular/MostPopular";
import SpecialOffers from "@/components/specialOffers/specialOffers";


export default function Home() {
  return (
    <div >
      <main>
        <Hero homeHero />
        <Explore />
        <BestCompany />
        <SpecialOffers />
        <ContainerCards/>
        <BookBike/>
        <MostPopular/>
        <HappyCustomers/>
      </main>
    </div>
  );
}

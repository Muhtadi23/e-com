
import CategorySectionOne from "../../components/Category/CategorySectionOne";
import HeroSection from "../../components/Hero/Hero";
import TopPicksSection from "../../components/Trending/TopPicks";
import TrendingDealsSection from "../../components/Trending/TrandingDeals";
import TestimonialsSectionOne from "../../components/Review/TestimonialsSectionOne";
import CategorySectionTwo from "../../components/Category/CategorySectionTwo";
import TrendingDealsSectionTwo from "../../components/Trending/TrendingDealsSectionTwo";

export default function Home() {
  return (
    <div className="min-h-screen">
        <HeroSection />
        <CategorySectionOne />
        <CategorySectionTwo />
        <TopPicksSection />
        <TrendingDealsSection />
        <TrendingDealsSectionTwo />
        <TestimonialsSectionOne />
    </div>
  );
}

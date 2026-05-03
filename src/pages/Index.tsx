import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroBanner from "@/components/home/HeroBanner";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import BurkaBanner from "@/components/home/BurkaBanner";
import NewArrivals from "@/components/home/NewArrivals";
import BestSellers from "@/components/home/BestSellers";
import SaleBanner from "@/components/home/SaleBanner";
import CustomerReviews from "@/components/home/CustomerReviews";
import Newsletter from "@/components/home/Newsletter";

const Index = () => (
  <div className="min-h-screen">
    <Header />
    <main>
      <HeroBanner />
      <FeaturedCategories />
      <BurkaBanner />
      <NewArrivals />
      <BestSellers />
      <SaleBanner />
      <CustomerReviews />
      <Newsletter />
    </main>
    <Footer />
  </div>
);

export default Index;

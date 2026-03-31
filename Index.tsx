import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import QuoteSection from "@/components/QuoteSection";
import PostcardSection from "@/components/PostcardSection";
import PastPostcardsSection from "@/components/PastPostcardsSection";
import BiosSection from "@/components/BiosSection";
import SurpriseSection from "@/components/SurpriseSection";
import MembershipSection from "@/components/MembershipSection";
import ShopSection from "@/components/ShopSection";
import CommissionsSection from "@/components/CommissionsSection";
import ShippingNote from "@/components/ShippingNote";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <QuoteSection />
      <HeroSection />
      <PostcardSection />
      <PastPostcardsSection />
      <BiosSection />
      <SurpriseSection />
      <MembershipSection />
      <ShopSection />
      <CommissionsSection />
      <ShippingNote />
      <Footer />
    </div>
  );
};

export default Index;

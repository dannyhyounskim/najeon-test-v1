import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import FeaturedProducts from "@/components/FeaturedProducts";
import EditorialBanner from "@/components/EditorialBanner";
import MarqueeStrip from "@/components/MarqueeStrip";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <CategoryGrid />
        <FeaturedProducts />
        <EditorialBanner />
        <MarqueeStrip />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}

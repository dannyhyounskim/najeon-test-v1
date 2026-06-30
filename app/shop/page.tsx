import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ShopGrid from "@/components/ShopGrid";

export const metadata = {
  title: "Shop — NAJEON",
  description: "Browse all NAJEON women's core essentials.",
};

export default function ShopPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <ShopGrid />
      </main>
      <Footer />
    </>
  );
}

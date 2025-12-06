import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Navbar from "@/components/Navbar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ReviewsSection from "@/components/ReviewSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FloatingWhatsApp />
      <Gallery/>
      <ReviewsSection />
      <LocationSection />
      <Footer />
    </main>
  );
}

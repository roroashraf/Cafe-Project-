import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
     <Navbar />
    <section className="min-h-screen bg-[#4a0000] text-white py-20 px-10">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-8">About Us</h1>
        <p className="text-lg mb-6">
          Welcome to Eugénie Café! We are passionate about delivering the finest coffee experience in Cairo. 
          Our mission is to provide a cozy and vibrant space for friends, families, and coffee lovers to connect 
          over great beverages and delicious treats.
        </p>
        <p className="text-lg mb-6">
          Our team believes in quality, creativity, and community. Whether you visit us for a morning coffee, an afternoon snack, 
          or a relaxed evening, we aim to make every moment memorable.
        </p>
        <p className="text-lg">
          Come and experience Eugénie Café — where every cup tells a story!
        </p>
      </div>
    </section>
    <Footer />

     </>
  );
}

import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import About from "@/components/home/About";
import Gallery from "@/components/home/Gallery";
import Stylists from "@/components/home/Stylists";
import Testimonials from "@/components/home/Testimonials";
import Booking from "@/components/home/Booking";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col w-full">
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Stylists />
      <Testimonials />
      <Booking />
      <Footer />
    </main>
  );
}

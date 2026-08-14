import Hero from "@/components/Hero/Hero";
import Tours from "@/components/Tours/Tours";
import Gallery from "@/components/Gallery/Gallery";
import About from "@/components/About/About";
import Reviews from "@/components/Reviews/Reviews";
import Info from "@/components/Info/Info";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Tours />
      <Gallery />
      <About />
      <Reviews />
      <Info />
      <Contact />
      <Footer />
    </>
  );
}
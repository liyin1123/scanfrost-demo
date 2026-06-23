import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import FeaturedProducts from "./components/FeaturedProducts";
import TrustBar from "./components/TrustBar";
import WhereToBuy from "./components/WhereToBuy";
import NewsSection from "./components/NewsSection";
import SupportStrip from "./components/SupportStrip";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories />
        <FeaturedProducts />
        <TrustBar />
        <WhereToBuy />
        <NewsSection />
        <SupportStrip />
      </main>
      <Footer />
    </>
  );
}

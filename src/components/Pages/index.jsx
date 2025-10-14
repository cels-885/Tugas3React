import Contact from "../shared/Contact";
import Footer from "../shared/Footer";
import Header from "../shared/Header";
import Hero from "../shared/Hero";
import ProductList from "../shared/ProductList";
import Team from "../shared/Team";
import Books from "./books";

export default function Home() {
  return (
    <>
      <Header />

      <Hero />

      <ProductList />

      {/* <Books/> */}

      <Team />

      <Contact />

      <Footer />
    </>
  );
}

import { Nav } from "../components/Nav";
import { Hero } from "../components/Hero";
import { Landmarks } from "../components/Landmarks";
import { Growth } from "../components/Growth";
import { Areas } from "../components/Areas";
import { HowItWorks } from "../components/HowItWorks";
import { ListCta } from "../components/ListCta";
import { Footer } from "../components/Footer";

export default function Landing() {
  return (
    <div className="page" id="top">
      <Nav />
      <main>
        <Hero />
        <Landmarks />
        <Growth />
        <Areas />
        <HowItWorks />
        <ListCta />
      </main>
      <Footer />
    </div>
  );
}

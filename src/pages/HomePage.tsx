import { Header } from "../components/layout/Header";
import { Hero } from "../components/Hero";
import { GigilAISection } from "../components/GigilAISection";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />

      {/* Hero Section with Background Video */}
      <section id="home">
        <Hero />
      </section>

      <GigilAISection />
    </div>
  );
};

export default HomePage;

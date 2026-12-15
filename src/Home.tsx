import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Features from "./sections/Features";
import WhyChoose from "./sections/WhyChoose";
import Industry from "./sections/Industry";
import SimpleWorkflow from "./sections/SimpleWorkflow";
import BusinessSetupSlider from "./sections/BusinessSetupSlider";
import UserTypes from "./sections/Whoit";
import BranchPlatform from "./sections/BranchPlatform";
import TakServices from "./sections/TakServices";
import TakSafe from "./sections/TakSafe";
import CTA from "./sections/CTA";

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <WhyChoose />
        <Industry />
        <SimpleWorkflow />
        <BusinessSetupSlider />
        <UserTypes />
        <BranchPlatform />
        <TakServices />
        <TakSafe />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default Home;

import React from "react";
import "@/App.css";
import { EditProvider } from "@/context/EditContext";
import EditModeToggle from "@/components/EditModeToggle";
import Hero from "@/components/Hero";
import IntroVideo from "@/components/IntroVideo";
import Portfolio from "@/components/Portfolio";
import About from "@/components/About";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useScrollAnimation, useParallax } from "@/hooks/useScrollAnimation";

function App() {
  useScrollAnimation();
  useParallax();

  return (
    <EditProvider>
      <div className="App">
        <Hero />
        <IntroVideo />
        <Portfolio />
        <About />
        <Services />
        <Testimonials />
        <Contact />
        <Footer />
        <EditModeToggle />
      </div>
    </EditProvider>
  );
}

export default App;

import React from "react";

import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Parts from "./components/Parts.jsx";
import WhyUs from "./components/WhyUs.jsx";
import Gallery from "./components/Gallery.jsx";
import Testimonials from "./components/Testimonials.jsx";
import FAQ from "./components/FAQ.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Floats from "./components/Float.jsx";
import Ubicaciones from "./components/Ubicaciones.jsx";

export default function App() {
  return (
    <div className="app">

      {/* Header fijo */}
      <Header />

      {/* Contenido */}
      <main className="main" id="inicio">
        <Hero />
        <Services />
        <Parts />
        <WhyUs />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
        <Ubicaciones/>
      </main>

      <Footer />

      {/* Botón flotante WhatsApp */}
      <Floats />
    </div>
  );
}

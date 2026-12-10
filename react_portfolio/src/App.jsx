import React, { Suspense, lazy, useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
// import "./App.css";

import { Navigation } from "./Components/NavbarSection";
import { HeroSection } from "./Components/HeroSection";
import { ContactSection } from "./Components/ContactSection";
import { Footer } from "./Components/Footer";
import About from "./Components/About";
import { Works } from "./Components/Works/Works";

const ScrollMascot3D = lazy(() => import("./Components/ScrollMascot3D"));

const App = () => {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 992px)").matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 992px)");
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <Navigation />
      {isDesktop && (
        <Suspense fallback={null}>
          <ScrollMascot3D />
        </Suspense>
      )}
      <main>
        <HeroSection />
        <About />
        <Works />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default App;

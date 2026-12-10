import React from "react";
import Navbar from "./sections/navbar/Navbar";
import Header from "./sections/header/Header";
import About from "./sections/about/About";
import Services from "./sections/services/Services";
import Contact from "./sections/contacts/Contact";
import Testimonials from "./sections/testimonials/Testimonials";
import Portfolio from "./sections/projects/Portfolio";
import { useRef } from "react";

// Installed pacages
// npm install react-icons --save
// npm install swiper --save, https://swiperjs.com/demos
// npm install react-scrollspy --save, floating nav
// npm install aos --save, for animating on scroll (check AOS for different effects)

const App = () => {
  const mainRef = useRef();


  return (
    <main ref={mainRef} >
      <Navbar />
      <Header />
      <About />
      <Services />
      <Portfolio />
      <Testimonials />
      <Contact />
    </main>
  );
};

export default App;

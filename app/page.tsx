"use client";

import About from "./components/About";
import Hero from "./components/Hero";
import NavbarBottom from "./components/NavbarBottom";
import NavbarTop from "./components/NavbarTop";
import Socials from "./components/Socials";
import Work from "./components/Work";

export default function Home() {
  return (
    <main>
      <NavbarTop />
      <Hero />
      <Work />
      <About />
      <Socials />
      <NavbarBottom />
    </main>
  );
}

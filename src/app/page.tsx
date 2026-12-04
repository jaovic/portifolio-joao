import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Stack from "@/components/Stack";
import Credentials from "@/components/Credentials";
import Repos from "@/components/Repos";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Work />
        <Experience />
        <Stack />
        <Credentials />
        <Repos />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

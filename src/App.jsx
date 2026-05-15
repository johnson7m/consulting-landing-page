import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import ProofStrip from "./sections/ProofStrip";
import Problems from "./sections/Problems";
import Assessment from "./sections/Assessment";
import Services from "./sections/Services";
import ArtifactPreview from "./sections/ArtifactPreview";
import Pricing from "./sections/Pricing";
import Results from "./sections/Results";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-slate-950 antialiased">
      <Navbar />
      <main>
        <Hero />
        <ProofStrip />
        <Problems />
        <Assessment />
        <Services />
        <ArtifactPreview />
        <Pricing />
        <Results />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import ProofStrip from "./sections/ProofStrip";
import Problems from "./sections/Problems";
import Assessment from "./sections/Assessment";
import Services from "./sections/Services";
import Pricing from "./sections/Pricing";
import Results from "./sections/Results";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import AssessmentPage from "./pages/AssessmentPage";
import AssessmentThankYouPage from "./pages/AssessmentThankYouPage";

function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <ProofStrip />
        <Problems />
        <Assessment />
        <Services />
        <Pricing />
        <Results />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const isAssessmentPage = path === "/assessment";
  const isAssessmentThankYouPage = path === "/assessment-thank-you";
  const isLandingPage = !isAssessmentPage && !isAssessmentThankYouPage;

  return (
    <div
      className={`min-h-screen text-slate-950 antialiased ${
        isLandingPage ? "site-gradient-shell" : "bg-stone-50"
      }`}
    >
      <Navbar />
      {isAssessmentPage && <AssessmentPage />}
      {isAssessmentThankYouPage && <AssessmentThankYouPage />}
      {!isAssessmentPage && !isAssessmentThankYouPage && <HomePage />}
    </div>
  );
}

export default App;

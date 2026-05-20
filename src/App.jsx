import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import ProofStrip from "./sections/ProofStrip";
import Problems from "./sections/Problems";
import Assessment from "./sections/Assessment";
import Services from "./sections/Services";
import Results from "./sections/Results";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import AssessmentPage from "./pages/AssessmentPage";
import AssessmentThankYouPage from "./pages/AssessmentThankYouPage";
import WhoWeHelpPage from "./pages/WhoWeHelpPage";
import SolutionsPage from "./pages/SolutionsPage";
import SolutionDetailPage from "./pages/SolutionDetailPage";
import StoryPage from "./pages/StoryPage";
import ContactPage from "./pages/ContactPage";
import PricingPage from "./pages/PricingPage";

function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <ProofStrip />
        <Problems />
        <Assessment />
        <Services />
        <Results />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const solutionSlug = path.startsWith("/solutions/")
    ? path.replace("/solutions/", "")
    : "";
  const isLandingPage = path === "/";
  const isKnownRoute =
    isLandingPage ||
    path === "/assessment" ||
    path === "/assessment-thank-you" ||
    path === "/who-we-help" ||
    path === "/solutions" ||
    Boolean(solutionSlug) ||
    path === "/our-story" ||
    path === "/talk-with-us" ||
    path === "/pricing";

  return (
    <div
      className={`min-h-screen text-slate-950 antialiased ${
        isLandingPage ? "site-gradient-shell" : "bg-stone-50"
      }`}
    >
      <Navbar />
      {path === "/assessment" && <AssessmentPage />}
      {path === "/assessment-thank-you" && <AssessmentThankYouPage />}
      {path === "/who-we-help" && <WhoWeHelpPage />}
      {path === "/solutions" && <SolutionsPage />}
      {solutionSlug && <SolutionDetailPage slug={solutionSlug} />}
      {path === "/our-story" && <StoryPage />}
      {path === "/talk-with-us" && <ContactPage />}
      {path === "/pricing" && <PricingPage />}
      {isLandingPage && <HomePage />}
      {!isKnownRoute && <HomePage />}
    </div>
  );
}

export default App;

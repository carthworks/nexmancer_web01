import { useEffect, useRef } from "react";
import AboutSection from "./components/AboutSection";
import CaseStudies from "./components/CaseStudies";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { GlobalStrip } from "./components/GlobalSection";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ProblemsSection from "./components/ProblemsSection";
import ProductPipeline from "./components/ProductPipeline";
import PageLoader from "./components/PageLoader";
import ConsentBanner from "./components/ConsentBanner";
import type { CaseStudySlug, InsightSlug, ServiceSlug } from "./data/content";
import { useRoute, type RoutePath } from "./lib/router";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import InsightsPage from "./pages/InsightsPage";
import LegalPage from "./pages/LegalPage";
import NotFoundPage from "./pages/NotFoundPage";
import PrinciplesPage from "./pages/PrinciplesPage";
import ProductsPage from "./pages/ProductsPage";
import ServicesPage from "./pages/ServicesPage";
import TrustPage from "./pages/TrustPage";
import WorkPage from "./pages/WorkPage";

function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-px" aria-hidden>
      <div ref={bar} className="h-full origin-left scale-x-0 bg-gradient-to-r from-accent via-violet to-cyan" />
    </div>
  );
}

function renderRoute(route: RoutePath) {
  if (route === "/services") return <ServicesPage />;
  if (route.startsWith("/services/")) {
    const slug = route.slice("/services/".length) as ServiceSlug;
    return <ServicesPage slug={slug} />;
  }
  if (route === "/work") return <WorkPage />;
  if (route.startsWith("/work/")) {
    const slug = route.slice("/work/".length) as CaseStudySlug;
    return <WorkPage slug={slug} />;
  }
  if (route === "/products") return <ProductsPage />;
  if (route === "/trust") return <TrustPage />;
  if (route === "/insights") return <InsightsPage />;
  if (route.startsWith("/insights/")) {
    const slug = route.slice("/insights/".length) as InsightSlug;
    return <InsightsPage slug={slug} />;
  }
  if (route === "/about") return <AboutPage />;
  if (route === "/principles") return <PrinciplesPage />;
  if (route === "/contact") return <ContactPage />;
  if (route === "/privacy") return <LegalPage docKey="privacy" />;
  if (route === "/terms") return <LegalPage docKey="terms" />;
  if (route === "/engagement") return <LegalPage docKey="engagement" />;
  if (route === "/404") return <NotFoundPage />;

  return (
    <>
      {/* 1. HERO */}
      <Hero />

      {/* 2. PROBLEMS WE SOLVE */}
      <ProblemsSection />

      {/* Capabilities, service tracks and AI × Security now live on /services
          and are reachable from the Services mega-menu — keeps the homepage short. */}

      {/* 3. PROOF OF WORK: CASE STUDIES */}
      <CaseStudies />

      {/* 4. ENGINEERING METHODOLOGY */}
      <ProductPipeline />

      {/* 5. COMPANY FOUNDATIONS, LEADERSHIP & ENGINEERING ETHOS */}
      <AboutSection />

      {/* 6. GLOBAL PRESENCE — one line (full map lives on /about) */}
      <GlobalStrip />

      {/* 7. CONTACT & DISCOVERY */}
      <ContactSection />
    </>
  );
}

export default function App({ initialRoute }: { initialRoute?: RoutePath } = {}) {
  const route = useRoute(initialRoute);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink text-fg">
      <PageLoader initialRoute={initialRoute} />
      <ScrollProgress />
      <Navbar currentRoute={route} />
      <main id="main">
        <div key={route} className="nx-cube-page-enter">
          {renderRoute(route)}
        </div>
      </main>
      <Footer />
      <ConsentBanner />
    </div>
  );
}

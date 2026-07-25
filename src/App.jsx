import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";

const Home = lazy(() => import("./pages/Home.jsx"));
const Mentorship = lazy(() => import("./pages/Mentorship.jsx"));
const Curriculum = lazy(() => import("./pages/Curriculum.jsx"));
const InsightsIndex = lazy(() => import("./pages/InsightsIndex.jsx"));
const InsightArticle = lazy(() => import("./pages/InsightArticle.jsx"));
const Results = lazy(() => import("./pages/Results.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Resources = lazy(() => import("./pages/Resources.jsx"));
const Pricing = lazy(() => import("./pages/Pricing.jsx"));
const FAQ = lazy(() => import("./pages/FAQ.jsx"));
const Apply = lazy(() => import("./pages/Apply.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const RiskDisclaimer = lazy(() => import("./pages/legal/RiskDisclaimer.jsx"));
const Privacy = lazy(() => import("./pages/legal/Privacy.jsx"));
const Terms = lazy(() => import("./pages/legal/Terms.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function PageFallback() {
  return <div className="min-h-[60vh]" aria-hidden="true" />;
}

export default function App() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="mentorship" element={<Mentorship />} />
          <Route path="curriculum" element={<Curriculum />} />
          <Route path="insights" element={<InsightsIndex />} />
          <Route path="insights/:slug" element={<InsightArticle />} />
          <Route path="results" element={<Results />} />
          <Route path="about" element={<About />} />
          <Route path="resources" element={<Resources />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="apply" element={<Apply />} />
          <Route path="contact" element={<Contact />} />
          <Route path="legal/risk-disclaimer" element={<RiskDisclaimer />} />
          <Route path="legal/privacy" element={<Privacy />} />
          <Route path="legal/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

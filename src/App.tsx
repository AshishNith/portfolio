import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SmoothScroll } from "@/lib/motion";
import Index from "./pages/Index";

const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const Business = lazy(() => import("./pages/Business"));
const Beyond = lazy(() => import("./pages/Beyond"));
const BeyondDetail = lazy(() => import("./pages/BeyondDetail"));
const NotFound = lazy(() => import("./pages/NotFound"));

const App = () => (
  <BrowserRouter>
    <SmoothScroll />
    <Suspense fallback={<div className="min-h-svh" />}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/services/:id" element={<ServiceDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/business" element={<Business />} />
        <Route path="/beyond" element={<Beyond />} />
        <Route path="/beyond/:id" element={<BeyondDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;

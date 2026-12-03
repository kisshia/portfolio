import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, MemoryRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { startLenis } from "./lib/lenis";
import Home from "./pages/Home";
import { CustomCursor, PageCurtain } from "./components/Cursor";

const Works = lazy(() => import("./pages/Works"));
const Project = lazy(() => import("./pages/Project"));

// The one-file preview build uses an in-memory router and skips Vercel analytics.
const isPreview = import.meta.env.VITE_PREVIEW === "1";
const Router = isPreview ? MemoryRouter : BrowserRouter;
// Vercel analytics only exist on Vercel; skip them on GitHub Pages (served under /portfolio/)
const onVercel = !isPreview && import.meta.env.BASE_URL === "/";

export default function App() {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    startLenis();
  }, []);

  return (
    <Router basename={isPreview ? undefined : import.meta.env.BASE_URL.replace(/\/$/, "") || undefined}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/myworks"
          element={
            <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
              <Works />
            </Suspense>
          }
        />
        <Route
          path="/work"
          element={
            <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
              <Works />
            </Suspense>
          }
        />
        <Route
          path="/work/:slug"
          element={
            <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
              <Project />
            </Suspense>
          }
        />
        <Route path="*" element={<Home />} />
      </Routes>
      <CustomCursor />
      <PageCurtain />
      {onVercel && <Analytics />}
      {onVercel && <SpeedInsights />}
    </Router>
  );
}

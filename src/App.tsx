import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AmbientBackdrop from "./components/AmbientBackdrop";
import ThemePicker from "./components/ThemePicker";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import CodeChroniclesPage from "./pages/CodeChroniclesPage";
import BlogsPage from "./pages/BlogsPage";
import { ThemeProvider } from "./lib/ThemeContext";

/** Restores scroll position on route change and honours #section links. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      // allow the target page to mount before scrolling
      const raf = requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.scrollTo({ top: 0 });
      });
      return () => cancelAnimationFrame(raf);
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return null;
}

/** "/portfolio/" on GitHub Pages, "/" everywhere else. */
const BASENAME = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter
        basename={BASENAME}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <ScrollManager />
        <div className="relative min-h-screen overflow-x-clip bg-[var(--t-bg-deep)] transition-colors duration-300">
          <AmbientBackdrop />
          <div className="relative z-10">
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/About" element={<AboutPage />} />
              <Route path="/Projects" element={<ProjectsPage />} />
              <Route path="/codechronicles" element={<CodeChroniclesPage />} />
              <Route path="/blogs" element={<BlogsPage />} />
              <Route path="*" element={<Home />} />
            </Routes>
            <Footer />
          </div>
          <ThemePicker />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

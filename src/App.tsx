import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import SmoothScroll from "./components/SmoothScroll";
import ScrollManager from "./components/ScrollManager";
import { ThemeProvider } from "./components/ThemeProvider";
import Landing from "./pages/Landing";
import NotFound from "./pages/NotFound";

/** The router is supplied by main.tsx (browser) and entry-server.tsx (pre-render). */
export default function App() {
  return (
    <ThemeProvider>
      <SmoothScroll />
      <ScrollManager />
      <CustomCursor />
      <div className="relative min-h-screen bg-canvas text-fg noise">
        <Navbar />
        <main className="relative">
          <Routes>
            <Route path="/" element={<Landing />} />
            {/* The site is one page. Old URLs go to the matching section. */}
            <Route path="/contact" element={<Navigate to="/#contact" replace />} />
            <Route path="/about" element={<Navigate to="/#about" replace />} />
            <Route path="/portfolio" element={<Navigate to="/#demos" replace />} />
            <Route path="/careers" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

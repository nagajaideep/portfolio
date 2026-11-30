import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeftRight } from "lucide-react";
import { RESUME, useProfile, type Profile } from "@/lib/profile";
import VisitorCount from "./VisitorCount";

const LINKS: Record<Profile, { label: string; href: string }[]> = {
  research: [
    { label: "Publications", href: "#research" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
  swe: [
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "SaaS", href: "#saas" },
    { label: "Skills", href: "#skills" },
    { label: "Open Source", href: "#opensource" },
    { label: "Contact", href: "#contact" },
  ],
};

const Navbar = () => {
  const { profile, setProfile } = useProfile();
  const current: Profile = profile ?? "research";
  const links = LINKS[current];
  const other: Profile = current === "research" ? "swe" : "research";
  const otherLabel = other === "research" ? "Research profile" : "SWE / AI profile";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border/40 shadow-lg" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setProfile(null);
          }}
          title="Back to profile choice"
          className="font-heading font-bold text-xl text-primary"
        >
          NJ<span className="text-foreground">.</span>
        </a>
          <VisitorCount />
        </div>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l, i) => (
            <motion.a
              key={l.href}
              href={l.href}
              className="nav-link"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              {l.label}
            </motion.a>
          ))}
          <button
            type="button"
            onClick={() => setProfile(other)}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
            title={`Switch to ${otherLabel}`}
          >
            <ArrowLeftRight size={14} />
            {otherLabel}
          </button>
          <a href={RESUME[current]} target="_blank" rel="noopener noreferrer" className="outline-button text-xs py-2 px-4">
            Resume
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-primary"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border/40 px-6 pb-6"
        >
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className="block py-3 nav-link"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setProfile(other);
            }}
            className="flex items-center gap-2 py-3 font-mono text-sm text-primary"
          >
            <ArrowLeftRight size={14} />
            Switch to {otherLabel}
          </button>
          <a href={RESUME[current]} target="_blank" rel="noopener noreferrer" className="block py-3 nav-link">
            Resume
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;

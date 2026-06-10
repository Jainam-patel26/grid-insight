import { useState, useEffect } from "react";
import { Menu, X, Zap } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Products", href: "#products" },
    { label: "Solutions", href: "#solutions" },
    { label: "Consulting", href: "#consulting" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "Calculators", href: "#calculators" },
    { label: "Resources", href: "#resources" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-[rgba(11,30,63,0.08)] shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#0b1e3f] flex items-center justify-center">
              <Zap size={16} className="text-[#10b981]" />
            </div>
            <span className="text-[#0b1e3f]" style={{ fontWeight: 700, fontSize: "1.1rem", letterSpacing: "-0.02em" }}>
              Grid Insight
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[#4a6080] hover:text-[#0b1e3f] transition-colors"
                style={{ fontSize: "0.875rem", fontWeight: 500 }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contact"
              className="px-4 py-2 text-[#0b1e3f] hover:text-[#10b981] transition-colors"
              style={{ fontSize: "0.875rem", fontWeight: 500 }}
            >
              Contact
            </a>
            <a
              href="#demo"
              className="px-5 py-2 bg-[#0b1e3f] text-white rounded-lg hover:bg-[#1a3a6b] transition-all duration-200"
              style={{ fontSize: "0.875rem", fontWeight: 600 }}
            >
              Book Demo
            </a>
          </div>

          <button
            className="lg:hidden p-2 text-[#0b1e3f]"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[rgba(11,30,63,0.08)] px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#4a6080] hover:text-[#0b1e3f] transition-colors py-1"
              style={{ fontWeight: 500 }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#demo"
            className="px-5 py-2.5 bg-[#0b1e3f] text-white rounded-lg text-center"
            style={{ fontWeight: 600 }}
            onClick={() => setMobileOpen(false)}
          >
            Book Demo
          </a>
        </div>
      )}
    </nav>
  );
}

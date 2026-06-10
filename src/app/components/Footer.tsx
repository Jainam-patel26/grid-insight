import { Zap, Linkedin, Mail, ArrowRight } from "lucide-react";

const footerLinks = {
  Products: ["VOLT — Bill Intelligence", "PULSE — Real-Time Monitoring", "Platform Overview", "Integrations"],
  Solutions: ["Manufacturing", "Pharma", "Hospitals", "Commercial Buildings", "Educational Institutes", "Government"],
  Consulting: ["Renewable Energy Advisory", "Energy Storage Consulting", "Platform Customization", "ESG & Net Zero Advisory"],
  Resources: ["Case Studies", "Knowledge Hub", "ROI Calculators", "Blog", "Webinars"],
  Company: ["About Grid Insight", "Careers", "Press", "Contact Us", "Privacy Policy", "Terms of Service"],
};

export function Footer() {
  return (
    <footer className="bg-[#0b1e3f] text-white">
      {/* Newsletter bar */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-white" style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.25rem" }}>
              Energy Intelligence Newsletter
            </div>
            <div style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.55)" }}>
              Monthly insights on energy cost reduction, regulatory changes, and sustainability.
            </div>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your work email"
              className="flex-1 md:w-72 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/35 outline-none focus:border-[#10b981]/50 transition-colors"
              style={{ fontSize: "0.875rem" }}
            />
            <button
              className="flex-shrink-0 px-4 py-2.5 bg-[#10b981] text-white rounded-xl hover:bg-[#059669] transition-colors flex items-center gap-2"
              style={{ fontWeight: 700, fontSize: "0.875rem" }}
            >
              Subscribe
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-[#10b981]/20 flex items-center justify-center">
                <Zap size={16} className="text-[#10b981]" />
              </div>
              <span style={{ fontWeight: 700, fontSize: "1.0625rem", letterSpacing: "-0.02em" }}>Grid Insight</span>
            </div>
            <p style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.65, maxWidth: "200px" }}>
              AI-powered Energy Intelligence Platform for Commercial & Industrial businesses across India.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Linkedin size={16} className="text-white/70" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Mail size={16} className="text-white/70" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <div className="text-white mb-4" style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                {category}
              </div>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="hover:text-[#10b981] transition-colors"
                      style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.5)", display: "block" }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)" }}>
            © 2025 Grid Insight Technologies Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
              <a
                key={link}
                href="#"
                className="hover:text-white/70 transition-colors"
                style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)" }}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Factory, Pill, Heart, Building2, GraduationCap, Landmark, ArrowRight } from "lucide-react";

const industries = [
  {
    icon: Factory,
    label: "Manufacturing",
    color: "#0b1e3f",
    challenges: ["Demand charges & peak penalties", "Power factor penalties", "Multi-shift load variability"],
    outcomes: ["15–25% reduction in energy costs", "Peak demand optimization", "Improved OEE through energy stability"],
    saving: "₹45L/year avg. savings",
  },
  {
    icon: Pill,
    label: "Pharma",
    color: "#7c3aed",
    challenges: ["24/7 continuous operations", "Power quality for sensitive equipment", "Regulatory compliance"],
    outcomes: ["Improved power reliability", "Lower DG running costs", "GMP-aligned energy reporting"],
    saving: "₹28L/year avg. savings",
  },
  {
    icon: Heart,
    label: "Hospitals",
    color: "#dc2626",
    challenges: ["Critical power reliability", "High HVAC & equipment load", "Backup system optimization"],
    outcomes: ["Energy resilience & continuity", "DG fuel cost reduction", "Real-time power quality"],
    saving: "₹32L/year avg. savings",
  },
  {
    icon: Building2,
    label: "Commercial Buildings",
    color: "#06b6d4",
    challenges: ["HVAC over-consumption", "Tenant sub-billing complexity", "Night-load waste"],
    outcomes: ["HVAC optimization up to 30%", "Automated tenant billing", "LEED credit support"],
    saving: "₹18L/year avg. savings",
  },
  {
    icon: GraduationCap,
    label: "Educational Institutes",
    color: "#f59e0b",
    challenges: ["Seasonal load variation", "Unmonitored hostel & lab loads", "Budget constraints"],
    outcomes: ["Optimised seasonal consumption", "Automated scheduling", "ESG reporting for rankings"],
    saving: "₹12L/year avg. savings",
  },
  {
    icon: Landmark,
    label: "Government",
    color: "#10b981",
    challenges: ["Budget constraints & audit pressure", "Aging infrastructure", "Multiple site complexity"],
    outcomes: ["Long-term capex reduction", "Compliance-ready reporting", "Multi-site benchmarking"],
    saving: "₹60L+/year per cluster",
  },
];

export function IndustrySolutions() {
  const [active, setActive] = useState(0);
  const current = industries[active];

  return (
    <section className="py-28 bg-[#f8fafc]" id="solutions">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(11,30,63,0.12)] bg-white mb-6">
            <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#4a6080", letterSpacing: "0.04em" }}>
              INDUSTRY SOLUTIONS
            </span>
          </div>
          <h2
            className="text-[#0b1e3f]"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}
          >
            Built for Every Energy-Intensive Industry
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Tabs */}
          <div className="flex flex-col gap-2">
            {industries.map((ind, i) => (
              <button
                key={ind.label}
                onClick={() => setActive(i)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all duration-200 ${
                  active === i
                    ? "bg-[#0b1e3f] text-white shadow-lg shadow-[#0b1e3f]/20"
                    : "bg-white text-[#4a6080] hover:text-[#0b1e3f] border border-[rgba(11,30,63,0.06)] hover:border-[rgba(11,30,63,0.15)]"
                }`}
              >
                <ind.icon size={17} style={{ color: active === i ? "#10b981" : ind.color, flexShrink: 0 }} />
                <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>{ind.label}</span>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl bg-white border border-[rgba(11,30,63,0.08)] p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: `${current.color}12` }}
                  >
                    <current.icon size={22} style={{ color: current.color }} />
                  </div>
                  <div>
                    <h3 className="text-[#0b1e3f]" style={{ fontSize: "1.375rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
                      {current.label}
                    </h3>
                    <div
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-white mt-1"
                      style={{ background: current.color, fontSize: "0.7rem", fontWeight: 700 }}
                    >
                      {current.saving}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <div className="text-[#4a6080] mb-3" style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      Typical Challenges
                    </div>
                    <ul className="space-y-2.5">
                      {current.challenges.map((c) => (
                        <li key={c} className="flex items-start gap-2.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 flex-shrink-0" />
                          <span className="text-[#4a6080]" style={{ fontSize: "0.875rem" }}>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-[#4a6080] mb-3" style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      Outcomes with Grid Insight
                    </div>
                    <ul className="space-y-2.5">
                      {current.outcomes.map((o) => (
                        <li key={o} className="flex items-start gap-2.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#10b981] mt-1.5 flex-shrink-0" />
                          <span className="text-[#0b1e3f]" style={{ fontSize: "0.875rem", fontWeight: 500 }}>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[rgba(11,30,63,0.06)]">
                  <a
                    href="#demo"
                    className="inline-flex items-center gap-2 text-[#0b1e3f] hover:text-[#10b981] transition-colors"
                    style={{ fontWeight: 700, fontSize: "0.875rem" }}
                  >
                    See {current.label} Case Study
                    <ArrowRight size={14} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

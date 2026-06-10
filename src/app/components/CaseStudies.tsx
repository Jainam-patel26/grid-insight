import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TrendingDown, ArrowRight, X } from "lucide-react";

const filters = ["All", "Manufacturing", "Pharma", "Hospitals", "Commercial"];

const cases = [
  {
    id: 1,
    industry: "Manufacturing",
    company: "Leading Auto Components Manufacturer, Pune",
    challenge: "Recurring PF penalties and incorrect contract demand resulted in consistent overcharging for 3 years.",
    solution: "VOLT audit identified 0.87 avg PF and 30% over-contracted demand. PULSE enabled real-time reactive power management.",
    results: ["₹32L in annual penalties identified", "₹18.5L recovered in billing adjustments", "PF improved to 0.97", "Contract demand optimized saving ₹8.2L/year"],
    metric: "₹32L",
    metricLabel: "Annual Penalties Identified",
    color: "#0b1e3f",
  },
  {
    id: 2,
    industry: "Pharma",
    company: "Mid-Sized API Manufacturer, Hyderabad",
    challenge: "High DG dependency during grid outages was inflating fuel costs by 40%. No visibility into actual vs contracted demand.",
    solution: "BESS feasibility study revealed 4hr backup potential with 30% DG run-hour reduction. PULSE monitoring deployed across 8 sub-meters.",
    results: ["40% O&M cost reduction on DG", "₹22L/year fuel cost savings", "99.98% power reliability achieved", "₹11.8L monthly inefficiency uncovered"],
    metric: "40%",
    metricLabel: "O&M Cost Reduction",
    color: "#7c3aed",
  },
  {
    id: 3,
    industry: "Commercial",
    company: "Grade A Office Complex, Bengaluru",
    challenge: "Tenants were being billed incorrectly and HVAC was running at full capacity even during low-occupancy hours.",
    solution: "Smart sub-metering with PULSE enabled accurate tenant billing. AI-driven HVAC scheduling based on occupancy forecasts.",
    results: ["20% total energy savings achieved", "₹1.86L monthly optimization in HVAC", "Tenant disputes eliminated", "LEED Silver rating supported"],
    metric: "20%",
    metricLabel: "Energy Savings",
    color: "#06b6d4",
  },
  {
    id: 4,
    industry: "Hospitals",
    company: "300-bed Multi-Specialty Hospital, Chennai",
    challenge: "Critical ICU and OT loads were on the same feeder as non-critical loads. Grid instability was affecting medical equipment.",
    solution: "Load segregation study and BESS integration for critical load protection. PULSE alerts configured for power quality events.",
    results: ["Zero critical load interruptions post-deployment", "₹14L/year DG fuel savings", "Power quality events reduced by 85%", "₹9.2L annual cost savings"],
    metric: "₹14L",
    metricLabel: "Annual DG Fuel Savings",
    color: "#dc2626",
  },
  {
    id: 5,
    industry: "Manufacturing",
    company: "Textile Mill, Coimbatore",
    challenge: "Open access solar was purchased but underperforming by 22% due to no monitoring. Losses were untracked.",
    solution: "PULSE integrated with SLDC generation data to track open access drawals. AI flagged three low-generation months for claims.",
    results: ["22% generation gap identified", "₹28L in SLA compensation recovered", "Solar plant O&M renegotiated", "₹6.4L/year ongoing monitoring savings"],
    metric: "₹28L",
    metricLabel: "SLA Compensation Recovered",
    color: "#0b1e3f",
  },
];

export function CaseStudies() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered = filter === "All" ? cases : cases.filter((c) => c.industry === filter);

  return (
    <section className="py-28 bg-[#f8fafc]" id="case-studies">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(11,30,63,0.12)] bg-white mb-6">
            <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#4a6080", letterSpacing: "0.04em" }}>
              CASE STUDIES
            </span>
          </div>
          <h2
            className="text-[#0b1e3f]"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}
          >
            Proven Results Across Industries
          </h2>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full transition-all ${
                filter === f
                  ? "bg-[#0b1e3f] text-white shadow"
                  : "bg-white text-[#4a6080] border border-[rgba(11,30,63,0.08)] hover:border-[rgba(11,30,63,0.2)]"
              }`}
              style={{ fontSize: "0.8125rem", fontWeight: 600 }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence>
            {filtered.map((c, i) => (
              <motion.div
                key={c.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="rounded-2xl bg-white border border-[rgba(11,30,63,0.07)] p-6 hover:shadow-lg hover:shadow-[#0b1e3f]/06 transition-all duration-300 cursor-pointer group"
                onClick={() => setExpanded(c.id)}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="px-2.5 py-1 rounded-full text-white"
                    style={{ background: c.color, fontSize: "0.7rem", fontWeight: 700 }}
                  >
                    {c.industry}
                  </span>
                  <div className="text-right">
                    <div className="text-[#0b1e3f]" style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1 }}>
                      {c.metric}
                    </div>
                    <div className="text-[#4a6080]" style={{ fontSize: "0.65rem", fontWeight: 600 }}>{c.metricLabel}</div>
                  </div>
                </div>

                <h4 className="text-[#0b1e3f] mb-2" style={{ fontSize: "0.875rem", fontWeight: 700 }}>{c.company}</h4>
                <p className="text-[#4a6080] mb-4" style={{ fontSize: "0.8125rem", lineHeight: 1.55 }}>
                  {c.challenge}
                </p>

                <div className="flex items-center gap-1.5 text-[#10b981] group-hover:gap-2.5 transition-all" style={{ fontSize: "0.8125rem", fontWeight: 700 }}>
                  <TrendingDown size={14} />
                  View Results
                  <ArrowRight size={13} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Expanded modal */}
        <AnimatePresence>
          {expanded !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setExpanded(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-2xl max-w-xl w-full p-8 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const c = cases.find((c) => c.id === expanded)!;
                  return (
                    <>
                      <div className="flex items-start justify-between mb-5">
                        <div>
                          <span className="px-2.5 py-1 rounded-full text-white mb-2 inline-block" style={{ background: c.color, fontSize: "0.7rem", fontWeight: 700 }}>
                            {c.industry}
                          </span>
                          <h3 className="text-[#0b1e3f]" style={{ fontSize: "1.1rem", fontWeight: 700 }}>{c.company}</h3>
                        </div>
                        <button onClick={() => setExpanded(null)} className="p-2 rounded-xl hover:bg-[#f0f4f9] transition-colors">
                          <X size={16} className="text-[#4a6080]" />
                        </button>
                      </div>

                      {[
                        { label: "Challenge", content: c.challenge },
                        { label: "Solution", content: c.solution },
                      ].map((s) => (
                        <div key={s.label} className="mb-4">
                          <div className="text-[#4a6080] mb-1" style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                            {s.label}
                          </div>
                          <p className="text-[#0b1e3f]" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>{s.content}</p>
                        </div>
                      ))}

                      <div>
                        <div className="text-[#4a6080] mb-2" style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                          Results
                        </div>
                        <ul className="space-y-2">
                          {c.results.map((r) => (
                            <li key={r} className="flex items-center gap-2.5">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#10b981] flex-shrink-0" />
                              <span className="text-[#0b1e3f]" style={{ fontSize: "0.875rem", fontWeight: 500 }}>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

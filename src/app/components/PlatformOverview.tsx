import { motion } from "motion/react";
import { Database, Cpu, BarChart2, TrendingDown, ChevronDown } from "lucide-react";

const flowSteps = [
  {
    icon: Database,
    label: "Data Sources",
    desc: "Smart meters, DG sets, solar inverters, SCADA, utility bills",
    color: "#0b1e3f",
  },
  {
    icon: Cpu,
    label: "Grid Insight AI Engine",
    desc: "Real-time processing, anomaly detection, demand forecasting, tariff optimization",
    color: "#10b981",
    highlight: true,
  },
  {
    icon: BarChart2,
    label: "Intelligence Insights",
    desc: "Actionable dashboards, alerts, reports, and optimization recommendations",
    color: "#06b6d4",
  },
  {
    icon: TrendingDown,
    label: "Verified Savings",
    desc: "Measured, verified, and reported energy and cost reductions",
    color: "#047857",
  },
];

export function PlatformOverview() {
  return (
    <section className="py-28 bg-[#f8fafc]" id="platform">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#10b981]/30 bg-[#d1fae5]/40 mb-6">
            <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#047857", letterSpacing: "0.04em" }}>
              THE PLATFORM
            </span>
          </div>
          <h2
            className="text-[#0b1e3f]"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}
          >
            One Platform for Energy Intelligence
          </h2>
          <p className="text-[#4a6080] mt-4" style={{ fontSize: "1.0625rem", lineHeight: 1.65 }}>
            From raw meter data to verified savings — Grid Insight connects every layer of your energy ecosystem.
          </p>
        </motion.div>

        <div className="flex flex-col items-center gap-0 max-w-lg mx-auto">
          {flowSteps.map((step, i) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="w-full"
            >
              <div
                className={`rounded-2xl border p-6 w-full ${
                  step.highlight
                    ? "bg-gradient-to-br from-[#0b1e3f] to-[#1a3a6b] border-transparent shadow-2xl shadow-[#0b1e3f]/25"
                    : "bg-white border-[rgba(11,30,63,0.08)] shadow-sm"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: step.highlight ? "rgba(255,255,255,0.12)" : `${step.color}10` }}
                  >
                    <step.icon size={20} style={{ color: step.highlight ? "#10b981" : step.color }} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: "1rem",
                        fontWeight: 700,
                        color: step.highlight ? "#ffffff" : "#0b1e3f",
                        marginBottom: "0.25rem",
                      }}
                    >
                      {step.label}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.8125rem",
                        color: step.highlight ? "rgba(255,255,255,0.65)" : "#4a6080",
                        lineHeight: 1.5,
                      }}
                    >
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>

              {i < flowSteps.length - 1 && (
                <div className="flex items-center justify-center py-3">
                  <ChevronDown size={18} className="text-[#10b981]" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

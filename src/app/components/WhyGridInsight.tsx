import { motion } from "motion/react";
import { Check, X } from "lucide-react";

const comparisons = [
  { feature: "AI-powered analysis", us: true, them: false },
  { feature: "Continuous real-time monitoring", us: true, them: false },
  { feature: "Automated anomaly detection", us: true, them: false },
  { feature: "Demand forecasting (24–72hr)", us: true, them: false },
  { feature: "Multi-site consolidated view", us: true, them: false },
  { feature: "Data-driven recommendations", us: true, them: false },
  { feature: "Enterprise scalability", us: true, them: false },
  { feature: "Verified savings measurement", us: true, them: false },
  { feature: "One-time manual audit", us: false, them: true },
  { feature: "Static periodic reports", us: false, them: true },
];

const processSteps = [
  { num: "01", title: "Upload Bill", desc: "Securely upload your electricity bill — we handle any format, any DISCOM." },
  { num: "02", title: "AI Analysis", desc: "Our engine decodes tariff components, detects anomalies, and benchmarks your parameters." },
  { num: "03", title: "Opportunity Detection", desc: "Precise identification of PF penalties, contract demand mismatches, and billing errors." },
  { num: "04", title: "Optimization Strategy", desc: "Prioritized action plan with implementation roadmap and expected savings." },
  { num: "05", title: "Savings Realized", desc: "Track verified savings continuously with PULSE monitoring and quarterly reviews." },
];

export function WhyGridInsight() {
  return (
    <section className="py-28 bg-[#f8fafc]" id="why">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(11,30,63,0.12)] bg-white mb-6">
            <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#4a6080", letterSpacing: "0.04em" }}>
              WHY GRID INSIGHT
            </span>
          </div>
          <h2
            className="text-[#0b1e3f]"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}
          >
            AI-Powered vs Traditional Consulting
          </h2>
        </motion.div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-[rgba(11,30,63,0.08)] overflow-hidden bg-white shadow-sm mb-24"
        >
          <div className="grid grid-cols-3 border-b border-[rgba(11,30,63,0.06)]">
            <div className="p-5" />
            <div className="p-5 bg-[#0b1e3f] text-center">
              <div className="text-[#10b981]" style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.1em" }}>GRID INSIGHT</div>
              <div className="text-white" style={{ fontSize: "0.9375rem", fontWeight: 800 }}>AI Platform</div>
            </div>
            <div className="p-5 text-center border-l border-[rgba(11,30,63,0.06)]">
              <div className="text-[#4a6080]" style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.1em" }}>TRADITIONAL</div>
              <div className="text-[#0b1e3f]" style={{ fontSize: "0.9375rem", fontWeight: 800 }}>Consulting</div>
            </div>
          </div>

          {comparisons.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-3 border-b border-[rgba(11,30,63,0.04)] last:border-0 ${i % 2 === 0 ? "bg-white" : "bg-[#fafbfc]"}`}
            >
              <div className="px-5 py-3.5 flex items-center">
                <span className="text-[#0b1e3f]" style={{ fontSize: "0.875rem", fontWeight: 500 }}>{row.feature}</span>
              </div>
              <div className="px-5 py-3.5 flex items-center justify-center bg-[#0b1e3f]/[0.02]">
                {row.us ? (
                  <div className="w-6 h-6 rounded-full bg-[#d1fae5] flex items-center justify-center">
                    <Check size={13} className="text-[#10b981]" strokeWidth={2.5} />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full bg-red-50 flex items-center justify-center">
                    <X size={13} className="text-red-400" strokeWidth={2.5} />
                  </div>
                )}
              </div>
              <div className="px-5 py-3.5 flex items-center justify-center border-l border-[rgba(11,30,63,0.04)]">
                {row.them ? (
                  <div className="w-6 h-6 rounded-full bg-[#d1fae5] flex items-center justify-center">
                    <Check size={13} className="text-[#10b981]" strokeWidth={2.5} />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full bg-red-50 flex items-center justify-center">
                    <X size={13} className="text-red-400" strokeWidth={2.5} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2
            className="text-[#0b1e3f]"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}
          >
            How It Works
          </h2>
          <p className="text-[#4a6080] mt-3" style={{ fontSize: "1rem", lineHeight: 1.6 }}>
            From bill to verified savings in five steps.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-4 relative">
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#10b981]/30 to-transparent" style={{ top: "2rem" }} />
          {processSteps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0b1e3f] to-[#1a3a6b] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#0b1e3f]/20">
                <span className="text-[#10b981]" style={{ fontSize: "0.875rem", fontWeight: 800 }}>{step.num}</span>
              </div>
              <h4 className="text-[#0b1e3f] mb-2" style={{ fontSize: "0.9375rem", fontWeight: 700 }}>{step.title}</h4>
              <p className="text-[#4a6080]" style={{ fontSize: "0.8rem", lineHeight: 1.55 }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

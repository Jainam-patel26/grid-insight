import { motion } from "motion/react";
import { CheckCircle2, FileText, Activity, ArrowRight } from "lucide-react";

const voltFeatures = [
  "Electricity Bill Audit",
  "Tariff Analysis & Benchmarking",
  "KVAH & Power Factor Analysis",
  "Hidden Penalty Identification",
  "Contract Demand Optimization",
  "Solar Savings Estimation",
];

const pulseFeatures = [
  "Real-Time Load Monitoring",
  "AI-Powered Analytics Engine",
  "Demand Forecasting (24–72hr)",
  "Predictive Fault Alerts",
  "Multi-Site Consolidated View",
  "Asset Performance Tracking",
];

export function ProductsSection() {
  return (
    <section className="py-28 bg-white" id="products">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(11,30,63,0.12)] bg-[#f0f4f9] mb-6">
            <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#4a6080", letterSpacing: "0.04em" }}>
              PRODUCTS
            </span>
          </div>
          <h2
            className="text-[#0b1e3f]"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}
          >
            Two Products. One Energy Intelligence Platform.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* VOLT */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group rounded-2xl border border-[rgba(11,30,63,0.08)] p-8 hover:shadow-xl hover:shadow-[#0b1e3f]/08 transition-all duration-300 bg-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#0b1e3f]/[0.03] -translate-y-1/2 translate-x-1/2" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#0b1e3f] flex items-center justify-center">
                  <FileText size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-[#10b981]" style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em" }}>
                    GRID INSIGHT
                  </div>
                  <h3 className="text-[#0b1e3f]" style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1 }}>
                    VOLT
                  </h3>
                </div>
              </div>
              <p className="text-[#0b1e3f]" style={{ fontSize: "1.0625rem", fontWeight: 600, marginBottom: "0.5rem" }}>
                Electricity Bill Intelligence
              </p>
              <p className="text-[#4a6080] mb-8" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>
                Transform your electricity bill into a strategic asset. VOLT identifies every rupee lost to inefficient tariffs, penalties, and poor billing parameters — automatically.
              </p>

              <ul className="space-y-3 mb-8">
                {voltFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <CheckCircle2 size={15} className="text-[#10b981] flex-shrink-0" />
                    <span className="text-[#4a6080]" style={{ fontSize: "0.875rem", fontWeight: 500 }}>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-6 border-t border-[rgba(11,30,63,0.06)]">
                <div>
                  <div className="text-[#0b1e3f]" style={{ fontSize: "1.5rem", fontWeight: 800 }}>Free</div>
                  <div className="text-[#4a6080]" style={{ fontSize: "0.75rem" }}>First bill audit</div>
                </div>
                <a
                  href="#audit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0b1e3f] text-white rounded-xl hover:bg-[#1a3a6b] transition-colors"
                  style={{ fontWeight: 700, fontSize: "0.875rem" }}
                >
                  Get Free Bill Audit
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* PULSE */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group rounded-2xl border border-[rgba(11,30,63,0.08)] p-8 hover:shadow-xl hover:shadow-[#10b981]/08 transition-all duration-300 bg-gradient-to-br from-[#0b1e3f] to-[#1a3a6b] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/[0.03] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#10b981]/[0.06] translate-y-1/2 -translate-x-1/2" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <Activity size={20} className="text-[#10b981]" />
                </div>
                <div>
                  <div className="text-[#10b981]" style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em" }}>
                    GRID INSIGHT
                  </div>
                  <h3 className="text-white" style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1 }}>
                    PULSE
                  </h3>
                </div>
              </div>
              <p className="text-white" style={{ fontSize: "1.0625rem", fontWeight: 600, marginBottom: "0.5rem" }}>
                Real-Time Energy Intelligence
              </p>
              <p className="text-white/65 mb-8" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>
                Continuous intelligence across every energy asset. PULSE gives you real-time visibility, AI-driven forecasting, and predictive alerts before problems become costs.
              </p>

              <ul className="space-y-3 mb-8">
                {pulseFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <CheckCircle2 size={15} className="text-[#10b981] flex-shrink-0" />
                    <span className="text-white/80" style={{ fontSize: "0.875rem", fontWeight: 500 }}>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-6 border-t border-white/10">
                <div>
                  <div className="text-white" style={{ fontSize: "1.5rem", fontWeight: 800 }}>Custom</div>
                  <div className="text-white/50" style={{ fontSize: "0.75rem" }}>Enterprise pricing</div>
                </div>
                <a
                  href="#demo"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#10b981] text-white rounded-xl hover:bg-[#059669] transition-colors"
                  style={{ fontWeight: 700, fontSize: "0.875rem" }}
                >
                  Schedule Demo
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

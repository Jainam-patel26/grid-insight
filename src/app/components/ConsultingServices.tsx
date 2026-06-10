import { motion } from "motion/react";
import { Sun, Battery, Settings, Leaf, Clock, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  {
    icon: Sun,
    title: "Renewable Energy Advisory",
    subtitle: "Solar & Open Access Strategy",
    timeline: "1–3 Weeks",
    color: "#f59e0b",
    bg: "#fffbeb",
    services: ["Rooftop solar feasibility & sizing", "Open access solar procurement", "PPA & RESCO structuring", "Net metering optimization"],
    deliverables: ["Detailed feasibility report", "Technology comparison matrix", "Financial model with IRR/payback", "Vendor shortlist & RFQ support"],
    benefit: "Typical ROI within 4–6 years",
  },
  {
    icon: Battery,
    title: "Energy Storage Consulting",
    subtitle: "BESS & Peak Shaving",
    timeline: "2–4 Weeks",
    color: "#06b6d4",
    bg: "#ecfeff",
    services: ["BESS feasibility study", "Peak demand shaving analysis", "DG displacement planning", "Grid outage resilience modeling"],
    deliverables: ["BESS sizing & technology selection", "Peak shaving dispatch strategy", "TCO & savings projection", "Integration roadmap"],
    benefit: "Demand charge reduction 20–40%",
  },
  {
    icon: Settings,
    title: "Platform Customization",
    subtitle: "EMS, SCADA & ERP Integration",
    timeline: "Custom",
    color: "#7c3aed",
    bg: "#f5f3ff",
    services: ["Energy Management System (EMS)", "SCADA integration & commissioning", "ERP & BMS connectivity", "Custom dashboard development"],
    deliverables: ["Integration architecture design", "API specification & documentation", "Testing & commissioning support", "Training & knowledge transfer"],
    benefit: "Full operational intelligence stack",
  },
  {
    icon: Leaf,
    title: "ESG & Net Zero Advisory",
    subtitle: "Carbon Accounting & Reporting",
    timeline: "4–6 Weeks",
    color: "#10b981",
    bg: "#f0fdf4",
    services: ["Scope 1, 2 & 3 carbon accounting", "Science-based targets (SBT) alignment", "Decarbonization roadmap", "ESG board & investor reporting"],
    deliverables: ["GHG inventory baseline report", "Net-zero pathway with milestones", "Annual ESG disclosure pack", "CDP/GRI aligned reporting templates"],
    benefit: "ESG score improvement in 6 months",
  },
];

export function ConsultingServices() {
  return (
    <section className="py-28 bg-white" id="consulting">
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
              CONSULTING SERVICES
            </span>
          </div>
          <h2
            className="text-[#0b1e3f]"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}
          >
            Energy Expertise Backed by AI
          </h2>
          <p className="text-[#4a6080] mt-4" style={{ fontSize: "1.0625rem", lineHeight: 1.65 }}>
            Every engagement is anchored in data. Our consultants use Grid Insight's AI engine to deliver faster, more accurate outcomes than traditional advisory.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-[rgba(11,30,63,0.07)] p-7 hover:shadow-lg hover:shadow-[#0b1e3f]/05 transition-all duration-300 bg-white group"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: s.bg }}>
                    <s.icon size={20} style={{ color: s.color }} />
                  </div>
                  <div>
                    <h3 className="text-[#0b1e3f]" style={{ fontSize: "1rem", fontWeight: 700, lineHeight: 1.2 }}>
                      {s.title}
                    </h3>
                    <div className="text-[#4a6080]" style={{ fontSize: "0.8rem", fontWeight: 500 }}>{s.subtitle}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[rgba(11,30,63,0.08)] bg-[#f8fafc] flex-shrink-0">
                  <Clock size={11} className="text-[#4a6080]" />
                  <span className="text-[#4a6080]" style={{ fontSize: "0.7rem", fontWeight: 600 }}>{s.timeline}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-5">
                <div>
                  <div className="text-[#4a6080] mb-2" style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    Services
                  </div>
                  <ul className="space-y-1.5">
                    {s.services.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <div className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0" style={{ background: s.color }} />
                        <span className="text-[#4a6080]" style={{ fontSize: "0.75rem" }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-[#4a6080] mb-2" style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    Deliverables
                  </div>
                  <ul className="space-y-1.5">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-1.5">
                        <CheckCircle2 size={10} className="mt-1 flex-shrink-0" style={{ color: s.color }} />
                        <span className="text-[#4a6080]" style={{ fontSize: "0.75rem" }}>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between pt-5 border-t border-[rgba(11,30,63,0.06)]">
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full"
                  style={{ background: s.bg }}
                >
                  <span style={{ fontSize: "0.75rem", fontWeight: 600, color: s.color }}>{s.benefit}</span>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-[#0b1e3f] group-hover:text-[#10b981] transition-colors"
                  style={{ fontSize: "0.8125rem", fontWeight: 700 }}
                >
                  Enquire
                  <ArrowRight size={13} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

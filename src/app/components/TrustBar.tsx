import { motion } from "motion/react";

const metrics = [
  { value: "200+", unit: "MW", label: "Energy Consulted" },
  { value: "₹100+", unit: "Cr", label: "Energy Cost Savings" },
  { value: "1.2M", unit: "tCO₂", label: "Emissions Reduced" },
  { value: "10+", unit: "Years", label: "Industry Experience" },
];

const logos = [
  "Tata Steel", "Reliance", "Infosys", "Apollo Hospitals",
  "Sun Pharma", "DLF", "Adani", "JSW Group",
];

export function TrustBar() {
  return (
    <section className="py-20 border-y border-[rgba(11,30,63,0.06)] bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center"
            >
              <div className="flex items-end justify-center gap-1 mb-1">
                <span
                  className="text-[#0b1e3f]"
                  style={{ fontSize: "2.5rem", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1 }}
                >
                  {m.value}
                </span>
                <span
                  className="text-[#10b981] mb-1"
                  style={{ fontSize: "1rem", fontWeight: 700 }}
                >
                  {m.unit}
                </span>
              </div>
              <div className="text-[#4a6080]" style={{ fontSize: "0.875rem", fontWeight: 500 }}>
                {m.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mb-8">
          <span className="text-[#4a6080]" style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Trusted by leading enterprises across India
          </span>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex gap-12 items-center animate-[marquee_20s_linear_infinite]"
            style={{ width: "max-content" }}
          >
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                className="flex-shrink-0 px-6 py-2 rounded-lg border border-[rgba(11,30,63,0.08)] bg-white text-[#4a6080] whitespace-nowrap"
                style={{ fontSize: "0.875rem", fontWeight: 600, letterSpacing: "-0.01em" }}
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}

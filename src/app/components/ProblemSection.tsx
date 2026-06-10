import { motion } from "motion/react";
import {
  AlertTriangle, TrendingUp, Zap, Sun, FileText, Eye, BarChart2
} from "lucide-react";

const problems = [
  {
    icon: FileText,
    title: "Hidden Bill Penalties",
    desc: "Most businesses overpay by 20–30% due to undetected tariff mismatches, incorrect contract demand, and avoidable surcharges.",
    cost: "₹2–8L/month hidden",
  },
  {
    icon: Zap,
    title: "Poor Power Factor",
    desc: "Low PF attracts significant penalties from DISCOMs. Every unit below 0.95 costs you money—often silently for years.",
    cost: "Up to 15% surcharge",
  },
  {
    icon: BarChart2,
    title: "Wrong Contract Demand",
    desc: "Over or under-contracted demand means you're either paying for capacity you don't use or incurring excess demand charges.",
    cost: "₹1.5L/month excess",
  },
  {
    icon: Sun,
    title: "Solar Underperformance",
    desc: "Without continuous monitoring, rooftop and open-access solar assets underperform by 10–25% due to undetected degradation.",
    cost: "₹30L/year per MW lost",
  },
  {
    icon: TrendingUp,
    title: "Rising Energy Costs",
    desc: "Commercial and industrial tariffs in India rise 5–12% annually. Without optimization, cost growth is unavoidable.",
    cost: "10% YoY increase",
  },
  {
    icon: Eye,
    title: "Zero Visibility",
    desc: "Manual meter readings give you yesterday's data. By the time you see a problem, it has already cost you.",
    cost: "Decisions on stale data",
  },
];

export function ProblemSection() {
  return (
    <section className="py-28 bg-white" id="problem">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-orange-200 bg-orange-50 mb-6">
            <AlertTriangle size={12} className="text-orange-600" />
            <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#9a3412", letterSpacing: "0.04em" }}>
              THE PROBLEM
            </span>
          </div>
          <h2
            className="text-[#0b1e3f]"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}
          >
            Most Businesses Don't Know How Much Energy They're Wasting
          </h2>
          <p className="text-[#4a6080] mt-4" style={{ fontSize: "1.0625rem", lineHeight: 1.65 }}>
            Hidden inefficiencies silently drain revenue. The challenge isn't saving energy — it's knowing where to look.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group rounded-2xl border border-[rgba(11,30,63,0.07)] p-6 hover:border-[rgba(11,30,63,0.15)] hover:shadow-lg hover:shadow-[#0b1e3f]/5 transition-all duration-300 bg-white"
            >
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center mb-4">
                <p.icon size={18} className="text-red-500" />
              </div>
              <h3 className="text-[#0b1e3f] mb-2" style={{ fontSize: "1rem", fontWeight: 700 }}>
                {p.title}
              </h3>
              <p className="text-[#4a6080] mb-4" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>
                {p.desc}
              </p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-700">
                <span style={{ fontSize: "0.75rem", fontWeight: 600 }}>{p.cost}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bridge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl bg-gradient-to-br from-[#0b1e3f] to-[#1a3a6b] p-10 text-white text-center"
        >
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-5">
            <Zap size={22} className="text-[#10b981]" />
          </div>
          <h3
            style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "0.75rem" }}
          >
            That's exactly why we built Grid Insight
          </h3>
          <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.65, maxWidth: "48rem", margin: "0 auto 2rem" }}>
            Our AI-powered platform continuously monitors your energy ecosystem, identifies inefficiencies the moment they appear, and delivers actionable optimization recommendations — automatically.
          </p>
          <a
            href="#products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#10b981] text-white rounded-xl hover:bg-[#059669] transition-colors"
            style={{ fontWeight: 700, fontSize: "0.9375rem" }}
          >
            See How It Works
          </a>
        </motion.div>
      </div>
    </section>
  );
}

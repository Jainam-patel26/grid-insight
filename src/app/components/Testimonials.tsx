import { motion } from "motion/react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Grid Insight's VOLT audit identified ₹28 lakh in annual penalties we didn't even know existed. The ROI was realized within 45 days of engagement.",
    name: "Vikram Mehta",
    title: "VP Operations, Auto Components Division",
    company: "Sona BLW Precision",
    industry: "Manufacturing",
    savings: "₹28L savings identified",
  },
  {
    quote: "The real-time visibility PULSE provides has transformed how we manage our three manufacturing sites. We can now act on energy data in minutes, not months.",
    name: "Priya Krishnaswamy",
    title: "Head of Sustainability",
    company: "Sun Pharma Formulations",
    industry: "Pharma",
    savings: "40% monitoring cost reduction",
  },
  {
    quote: "As a hospital administrator, uninterrupted power is non-negotiable. Grid Insight gave us both the visibility and the strategy to ensure it — at 20% lower energy cost.",
    name: "Dr. Arun Sharma",
    title: "Director, Hospital Operations",
    company: "Apollo Health City",
    industry: "Hospitals",
    savings: "₹32L annual optimization",
  },
  {
    quote: "The ESG reporting module alone justified the investment. Our board now has real-time carbon data that previously required a 3-month annual exercise to compile.",
    name: "Nandita Rao",
    title: "Chief Sustainability Officer",
    company: "Brigade Enterprises",
    industry: "Commercial Real Estate",
    savings: "GHG baseline in 2 weeks",
  },
];

export function Testimonials() {
  return (
    <section className="py-28 bg-white" id="testimonials">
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
              CLIENT STORIES
            </span>
          </div>
          <h2
            className="text-[#0b1e3f]"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}
          >
            Trusted by Energy Leaders Across India
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`rounded-2xl p-8 border ${
                i === 0
                  ? "bg-gradient-to-br from-[#0b1e3f] to-[#1a3a6b] border-transparent"
                  : "bg-white border-[rgba(11,30,63,0.07)] hover:shadow-lg hover:shadow-[#0b1e3f]/06 transition-shadow"
              }`}
            >
              <Quote
                size={28}
                className="mb-5"
                style={{ color: i === 0 ? "rgba(16,185,129,0.5)" : "rgba(11,30,63,0.12)" }}
              />
              <p
                className="mb-6"
                style={{
                  fontSize: "1rem",
                  lineHeight: 1.7,
                  color: i === 0 ? "rgba(255,255,255,0.9)" : "#0b1e3f",
                  fontWeight: 400,
                }}
              >
                "{t.quote}"
              </p>

              <div className="flex items-end justify-between">
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem", color: i === 0 ? "#ffffff" : "#0b1e3f" }}>
                    {t.name}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: i === 0 ? "rgba(255,255,255,0.6)" : "#4a6080", marginTop: "0.125rem" }}>
                    {t.title}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: i === 0 ? "rgba(255,255,255,0.5)" : "#4a6080" }}>
                    {t.company}
                  </div>
                </div>
                <div
                  className="px-3 py-1.5 rounded-full flex-shrink-0 ml-4"
                  style={{
                    background: i === 0 ? "rgba(16,185,129,0.15)" : "#d1fae5",
                    color: i === 0 ? "#10b981" : "#047857",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                  }}
                >
                  {t.savings}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { TrendingDown, Zap, Sun, Leaf, ArrowRight } from "lucide-react";

const powerData = [
  { t: "00:00", load: 420, solar: 0, forecast: 400 },
  { t: "04:00", load: 380, solar: 0, forecast: 370 },
  { t: "08:00", load: 680, solar: 120, forecast: 660 },
  { t: "12:00", load: 820, solar: 380, forecast: 800 },
  { t: "16:00", load: 900, solar: 210, forecast: 880 },
  { t: "20:00", load: 750, solar: 40, forecast: 730 },
  { t: "23:59", load: 500, solar: 0, forecast: 480 },
];

function AnimatedCounter({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const step = target / 60;
    let current = 0;
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      setValue(Math.floor(current));
      if (current >= target) clearInterval(interval);
    }, 20);
    return () => clearInterval(interval);
  }, [target]);
  return <span>{prefix}{value.toLocaleString()}{suffix}</span>;
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-white">
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#0b1e3f 1px, transparent 1px), linear-gradient(90deg, #0b1e3f 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Gradient blobs */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full opacity-[0.06] blur-3xl bg-[#0b1e3f]" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full opacity-[0.04] blur-3xl bg-[#10b981]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#10b981]/30 bg-[#d1fae5]/40 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
            <span className="text-[#047857]" style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.04em" }}>
              AI-POWERED ENERGY INTELLIGENCE
            </span>
          </div>

          <h1
            className="text-[#0b1e3f] mb-6"
            style={{
              fontSize: "clamp(2.5rem, 5vw, 3.75rem)",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Energy Intelligence
            <br />
            for Commercial &amp;
            <br />
            <span className="text-[#10b981]">Industrial</span> Business
          </h1>

          <p
            className="text-[#4a6080] mb-10 max-w-lg"
            style={{ fontSize: "1.125rem", lineHeight: 1.65, fontWeight: 400 }}
          >
            Reduce electricity costs, optimize solar investments, improve power quality, and accelerate your net-zero journey through AI-driven analytics and consulting.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#demo"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0b1e3f] text-white rounded-xl hover:bg-[#1a3a6b] transition-all duration-200 shadow-lg shadow-[#0b1e3f]/20"
              style={{ fontWeight: 700, fontSize: "0.9375rem" }}
            >
              Book Demo
              <ArrowRight size={16} />
            </a>
            <a
              href="#audit"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-[#0b1e3f] border border-[rgba(11,30,63,0.15)] rounded-xl hover:border-[#0b1e3f]/30 transition-all duration-200"
              style={{ fontWeight: 600, fontSize: "0.9375rem" }}
            >
              Claim Free Bill Audit
            </a>
          </div>
        </motion.div>

        {/* Right — dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div
            className="rounded-2xl border border-[rgba(11,30,63,0.08)] bg-white/80 backdrop-blur-xl shadow-2xl shadow-[#0b1e3f]/10 overflow-hidden"
          >
            {/* Dashboard header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[rgba(11,30,63,0.06)] bg-[#f8fafc]">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
              <span className="text-[#4a6080]" style={{ fontSize: "0.75rem", fontWeight: 600 }}>
                Grid Insight PULSE — Live Monitor
              </span>
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            </div>

            <div className="p-5 space-y-4">
              {/* Metric cards row */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Live Demand", value: "847 kW", sub: "+2.3% vs avg", icon: Zap, color: "#0b1e3f", bg: "#f0f4f9" },
                  { label: "Solar Output", value: "214 kW", sub: "25.3% of load", icon: Sun, color: "#10b981", bg: "#d1fae5" },
                  { label: "Cost Today", value: "₹1.24L", sub: "-₹18K optimized", icon: TrendingDown, color: "#06b6d4", bg: "#cffafe" },
                  { label: "CO₂ Avoided", value: "1.8 tCO₂", sub: "This month", icon: Leaf, color: "#047857", bg: "#d1fae5" },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl p-3.5"
                    style={{ background: m.bg }}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[#4a6080]" style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                        {m.label}
                      </span>
                      <m.icon size={13} style={{ color: m.color }} />
                    </div>
                    <div className="text-[#0b1e3f]" style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
                      {m.value}
                    </div>
                    <div style={{ fontSize: "0.7rem", color: m.color, fontWeight: 500 }}>{m.sub}</div>
                  </div>
                ))}
              </div>

              {/* Chart */}
              <div className="rounded-xl border border-[rgba(11,30,63,0.06)] p-3.5 bg-white">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[#0b1e3f]" style={{ fontSize: "0.75rem", fontWeight: 600 }}>
                    24-Hour Load &amp; Solar Profile
                  </span>
                  <div className="flex gap-3">
                    {[
                      { label: "Load", color: "#0b1e3f" },
                      { label: "Solar", color: "#10b981" },
                      { label: "Forecast", color: "#06b6d4" },
                    ].map((l) => (
                      <div key={l.label} className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                        <span style={{ fontSize: "0.65rem", color: "#4a6080", fontWeight: 500 }}>{l.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={140}>
                  <AreaChart data={powerData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                    <defs>
                      <linearGradient id="loadGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0b1e3f" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#0b1e3f" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="solarGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="t" tick={{ fontSize: 9, fill: "#4a6080" }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fontSize: 9, fill: "#4a6080" }} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{ fontSize: "0.7rem", border: "none", borderRadius: "8px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
                    />
                    <Area type="monotone" dataKey="load" stroke="#0b1e3f" strokeWidth={1.5} fill="url(#loadGrad)" />
                    <Area type="monotone" dataKey="solar" stroke="#10b981" strokeWidth={1.5} fill="url(#solarGrad)" />
                    <Line type="monotone" dataKey="forecast" stroke="#06b6d4" strokeWidth={1.5} strokeDasharray="4 3" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Alert banner */}
              <div className="rounded-xl border border-[#10b981]/20 bg-[#d1fae5]/40 px-4 py-3 flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#10b981] flex items-center justify-center flex-shrink-0">
                  <span style={{ fontSize: "0.7rem", color: "white", fontWeight: 700 }}>AI</span>
                </div>
                <div>
                  <div className="text-[#0b1e3f]" style={{ fontSize: "0.75rem", fontWeight: 600 }}>
                    Demand peak predicted at 16:30 today
                  </div>
                  <div className="text-[#047857]" style={{ fontSize: "0.7rem", fontWeight: 500 }}>
                    Shift 3 loads now to save ₹8,400 in demand charges
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

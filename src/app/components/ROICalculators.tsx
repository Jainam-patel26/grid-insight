import { useState } from "react";
import { motion } from "motion/react";
import { Calculator, TrendingDown, ArrowRight } from "lucide-react";

type CalcResult = {
  label: string;
  value: string;
  highlight?: boolean;
};

function BillSavingsCalc() {
  const [monthlyBill, setMonthlyBill] = useState(500000);
  const [contractDemand, setContractDemand] = useState(500);
  const [pf, setPf] = useState(0.88);

  const pfPenalty = pf < 0.95 ? monthlyBill * 0.12 : 0;
  const cdWaste = monthlyBill * 0.18;
  const hiddenSavings = pfPenalty + cdWaste;
  const annualSavings = hiddenSavings * 12;

  const results: CalcResult[] = [
    { label: "PF Penalty (monthly)", value: `₹${(pfPenalty / 1000).toFixed(1)}K` },
    { label: "Contract Demand Waste", value: `₹${(cdWaste / 1000).toFixed(1)}K` },
    { label: "Total Monthly Savings", value: `₹${(hiddenSavings / 1000).toFixed(1)}K`, highlight: true },
    { label: "Annual Savings Potential", value: `₹${(annualSavings / 100000).toFixed(2)}L`, highlight: true },
  ];

  return (
    <div>
      <div className="space-y-5 mb-6">
        {[
          { label: "Monthly Electricity Bill (₹)", value: monthlyBill, min: 50000, max: 5000000, step: 50000, setter: setMonthlyBill, format: (v: number) => `₹${(v / 1000).toFixed(0)}K` },
          { label: "Contract Demand (kVA)", value: contractDemand, min: 100, max: 5000, step: 50, setter: setContractDemand, format: (v: number) => `${v} kVA` },
          { label: "Average Power Factor", value: pf, min: 0.7, max: 1, step: 0.01, setter: setPf, format: (v: number) => v.toFixed(2) },
        ].map((field) => (
          <div key={field.label}>
            <div className="flex justify-between mb-1.5">
              <span className="text-[#0b1e3f]" style={{ fontSize: "0.8rem", fontWeight: 600 }}>{field.label}</span>
              <span className="text-[#10b981]" style={{ fontSize: "0.8rem", fontWeight: 700 }}>{field.format(field.value)}</span>
            </div>
            <input
              type="range"
              min={field.min}
              max={field.max}
              step={field.step}
              value={field.value}
              onChange={(e) => field.setter(Number(e.target.value))}
              className="w-full h-1.5 rounded-full appearance-none bg-[#e5e7eb] cursor-pointer"
              style={{ accentColor: "#10b981" }}
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {results.map((r) => (
          <div
            key={r.label}
            className={`rounded-xl p-3 ${r.highlight ? "bg-[#0b1e3f] text-white" : "bg-[#f0f4f9]"}`}
          >
            <div style={{ fontSize: "0.65rem", fontWeight: 600, opacity: 0.65, marginBottom: "0.25rem" }}>{r.label}</div>
            <div style={{ fontSize: "1.125rem", fontWeight: 800, letterSpacing: "-0.02em" }}>{r.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SolarROICalc() {
  const [capacity, setCapacity] = useState(100);
  const [tariff, setTariff] = useState(8);
  const [capex, setCapex] = useState(4500000);

  const annualGeneration = capacity * 1400;
  const annualSavings = annualGeneration * tariff;
  const payback = capex / annualSavings;
  const irr = ((annualSavings / capex) * 1.3 * 100).toFixed(1);

  const results: CalcResult[] = [
    { label: "Annual Generation", value: `${(annualGeneration / 1000).toFixed(0)}K kWh` },
    { label: "Annual Savings", value: `₹${(annualSavings / 100000).toFixed(1)}L` },
    { label: "Payback Period", value: `${payback.toFixed(1)} yrs`, highlight: true },
    { label: "Estimated IRR", value: `${irr}%`, highlight: true },
  ];

  return (
    <div>
      <div className="space-y-5 mb-6">
        {[
          { label: "Solar Capacity (kWp)", value: capacity, min: 20, max: 2000, step: 10, setter: setCapacity, format: (v: number) => `${v} kWp` },
          { label: "Grid Tariff (₹/kWh)", value: tariff, min: 5, max: 15, step: 0.5, setter: setTariff, format: (v: number) => `₹${v.toFixed(1)}` },
          { label: "System CapEx (₹)", value: capex, min: 500000, max: 50000000, step: 500000, setter: setCapex, format: (v: number) => `₹${(v / 100000).toFixed(0)}L` },
        ].map((field) => (
          <div key={field.label}>
            <div className="flex justify-between mb-1.5">
              <span className="text-[#0b1e3f]" style={{ fontSize: "0.8rem", fontWeight: 600 }}>{field.label}</span>
              <span className="text-[#10b981]" style={{ fontSize: "0.8rem", fontWeight: 700 }}>{field.format(field.value)}</span>
            </div>
            <input
              type="range"
              min={field.min}
              max={field.max}
              step={field.step}
              value={field.value}
              onChange={(e) => field.setter(Number(e.target.value))}
              className="w-full h-1.5 rounded-full appearance-none bg-[#e5e7eb] cursor-pointer"
              style={{ accentColor: "#10b981" }}
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {results.map((r) => (
          <div
            key={r.label}
            className={`rounded-xl p-3 ${r.highlight ? "bg-[#0b1e3f] text-white" : "bg-[#f0f4f9]"}`}
          >
            <div style={{ fontSize: "0.65rem", fontWeight: 600, opacity: 0.65, marginBottom: "0.25rem" }}>{r.label}</div>
            <div style={{ fontSize: "1.125rem", fontWeight: 800, letterSpacing: "-0.02em" }}>{r.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const calcTabs = [
  { label: "Bill Savings", Component: BillSavingsCalc },
  { label: "Solar ROI", Component: SolarROICalc },
];

export function ROICalculators() {
  const [activeCalc, setActiveCalc] = useState(0);
  const ActiveCalc = calcTabs[activeCalc].Component;

  return (
    <section className="py-28 bg-white" id="calculators">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(11,30,63,0.12)] bg-[#f0f4f9] mb-6">
              <Calculator size={12} className="text-[#4a6080]" />
              <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#4a6080", letterSpacing: "0.04em" }}>
                ROI CALCULATORS
              </span>
            </div>
            <h2
              className="text-[#0b1e3f] mb-5"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}
            >
              Calculate Your Energy Savings Potential
            </h2>
            <p className="text-[#4a6080] mb-8" style={{ fontSize: "1.0625rem", lineHeight: 1.65 }}>
              Get a quick estimate of your savings with our interactive calculators. For a detailed, site-specific analysis — use Grid Insight.
            </p>

            <div className="space-y-4">
              {[
                { icon: "01", title: "Electricity Bill Savings Calculator", desc: "Identify PF penalties, contract demand waste, and tariff mismatches" },
                { icon: "02", title: "Solar ROI Calculator", desc: "Payback period and IRR for rooftop and open access solar" },
                { icon: "03", title: "BESS Feasibility Calculator", desc: "Battery storage sizing and peak shaving potential" },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl border border-[rgba(11,30,63,0.06)] hover:border-[rgba(11,30,63,0.15)] transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-[#0b1e3f] flex items-center justify-center flex-shrink-0">
                    <span className="text-white" style={{ fontSize: "0.65rem", fontWeight: 800 }}>{item.icon}</span>
                  </div>
                  <div>
                    <div className="text-[#0b1e3f] mb-0.5" style={{ fontSize: "0.875rem", fontWeight: 700 }}>{item.title}</div>
                    <div className="text-[#4a6080]" style={{ fontSize: "0.8rem" }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="rounded-2xl border border-[rgba(11,30,63,0.08)] bg-white shadow-xl shadow-[#0b1e3f]/05 overflow-hidden">
              <div className="flex border-b border-[rgba(11,30,63,0.06)]">
                {calcTabs.map((tab, i) => (
                  <button
                    key={tab.label}
                    onClick={() => setActiveCalc(i)}
                    className={`flex-1 py-3.5 text-center transition-colors ${
                      activeCalc === i
                        ? "bg-[#0b1e3f] text-white"
                        : "text-[#4a6080] hover:text-[#0b1e3f] bg-[#f8fafc]"
                    }`}
                    style={{ fontSize: "0.8125rem", fontWeight: 700 }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-6">
                <ActiveCalc />
              </div>

              <div className="px-6 pb-6">
                <a
                  href="#contact"
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-[#10b981] text-white rounded-xl hover:bg-[#059669] transition-colors"
                  style={{ fontWeight: 700, fontSize: "0.9rem" }}
                >
                  Get Detailed Analysis
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

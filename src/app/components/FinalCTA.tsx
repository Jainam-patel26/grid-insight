import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

function EnergyGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const nodes: { x: number; y: number; vx: number; vy: number; pulse: number }[] = [];
    for (let i = 0; i < 40; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.02;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      });

      nodes.forEach((a, i) => {
        nodes.slice(i + 1).forEach((b) => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(16,185,129,${(1 - dist / 140) * 0.25})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        });
      });

      nodes.forEach((n) => {
        const radius = 2 + Math.sin(n.pulse) * 1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(16,185,129,0.5)";
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.6 }}
    />
  );
}

export function FinalCTA() {
  return (
    <section className="py-28 bg-gradient-to-br from-[#0b1e3f] to-[#1a3a6b] relative overflow-hidden" id="demo">
      <EnergyGrid />
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#10b981]/30 bg-[#10b981]/10 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
            <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#10b981", letterSpacing: "0.04em" }}>
              GET STARTED TODAY
            </span>
          </div>

          <h2
            className="text-white mb-6"
            style={{
              fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            Ready to Reduce Energy Costs and Accelerate Sustainability?
          </h2>

          <p
            className="mb-10 mx-auto max-w-2xl"
            style={{ fontSize: "1.125rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.65 }}
          >
            Join 200+ commercial and industrial businesses already saving with Grid Insight. Start with a free electricity bill audit — no commitment required.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#10b981] text-white rounded-xl hover:bg-[#059669] transition-all duration-200 shadow-lg shadow-[#10b981]/30"
              style={{ fontWeight: 700, fontSize: "1rem" }}
            >
              Book a Demo
              <ArrowRight size={17} />
            </a>
            <a
              href="#audit"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-xl hover:bg-white/15 transition-all duration-200"
              style={{ fontWeight: 600, fontSize: "1rem" }}
            >
              Claim Free Bill Audit
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { value: "48hr", label: "First audit delivered" },
              { value: "₹0", label: "Upfront commitment" },
              { value: "100%", label: "Data confidential" },
            ].map((m) => (
              <div key={m.label} className="text-center">
                <div className="text-white mb-1" style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
                  {m.value}
                </div>
                <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.55)", fontWeight: 500 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

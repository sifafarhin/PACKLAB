import { motion } from "framer-motion";
import { ArrowRight, FlaskConical, Sparkles, Box, Leaf } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#17231D] overflow-hidden">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-6 md:px-14">
        <div className="text-2xl font-bold tracking-tight">
          PACK<span className="text-[#8FAF62]">LAB</span>
        </div>

        <button
          onClick={() => navigate("/login")}
          className="text-sm font-semibold hover:text-[#8FAF62] transition"
        >
          Sign in
        </button>
      </nav>

      {/* HERO */}
      <main className="px-6 md:px-14">

        <section className="min-h-[75vh] flex items-center">
          <div className="grid lg:grid-cols-2 gap-16 items-center w-full max-w-7xl mx-auto">

            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#17231D]/10 text-sm mb-7">
                <FlaskConical size={16} />
                Intelligent Food Packaging Lab
              </div>

              <h1 className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight">
                Food deserves
                <br />
                <span className="text-[#8FAF62]">the right package.</span>
              </h1>

              <p className="mt-7 max-w-xl text-lg md:text-xl text-[#17231D]/65 leading-relaxed">
                Design smarter food packaging using food properties,
                storage conditions, barrier requirements and intelligent
                engineering recommendations.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">
                <button
                  onClick={() => navigate("/login")}
                  className="group flex items-center gap-3 px-7 py-4 rounded-full bg-[#17231D] text-white font-semibold hover:scale-[1.02] transition"
                >
                  ENTER THE LAB
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition"
                  />
                </button>

                <div className="flex items-center gap-2 px-5 py-4 text-sm text-[#17231D]/60">
                  <Sparkles size={17} />
                  AI-assisted packaging design
                </div>
              </div>
            </motion.div>

            {/* RIGHT — VISUAL */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative flex justify-center"
            >

              {/* decorative blobs */}
              <div className="absolute w-72 h-72 rounded-full bg-[#E7A46B]/30 blur-3xl" />
              <div className="absolute -right-5 bottom-5 w-52 h-52 rounded-full bg-[#8FAF62]/30 blur-3xl" />

              {/* package illustration */}
              <div className="relative w-[320px] h-[390px] md:w-[390px] md:h-[470px]">

                {/* package */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-x-8 top-8 bottom-8 bg-white rounded-[2.5rem] shadow-2xl border border-[#17231D]/10 p-8 rotate-[-4deg]"
                >
                  <div className="h-full rounded-[2rem] bg-[#E7A46B]/25 flex flex-col justify-between p-7">

                    <div className="flex justify-between">
                      <span className="text-xs font-bold tracking-widest">
                        PACKLAB
                      </span>

                      <Leaf size={20} className="text-[#8FAF62]" />
                    </div>

                    <div>
                      <div className="text-6xl mb-4">🥑</div>

                      <p className="text-sm uppercase tracking-widest opacity-50">
                        Fresh Food
                      </p>

                      <h3 className="text-3xl font-bold mt-1">
                        Smart Pack
                      </h3>

                      <p className="text-sm opacity-60 mt-3">
                        Designed for freshness.
                      </p>
                    </div>

                    <div className="flex justify-between text-xs">
                      <span>OTR optimized</span>
                      <span>WVTR optimized</span>
                    </div>
                  </div>
                </motion.div>

                {/* floating material chip */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute right-0 top-24 bg-[#17231D] text-white rounded-2xl px-5 py-4 shadow-xl"
                >
                  <p className="text-[10px] uppercase tracking-widest opacity-60">
                    Material
                  </p>
                  <p className="font-semibold mt-1">PET + PE</p>
                </motion.div>

                {/* floating freshness chip */}
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute left-0 bottom-20 bg-white rounded-2xl px-5 py-4 shadow-xl border border-[#17231D]/10"
                >
                  <p className="text-[10px] uppercase tracking-widest opacity-50">
                    Freshness
                  </p>
                  <p className="font-bold text-lg">↑ 18 days</p>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* PRODUCT PHILOSOPHY */}
        <section className="max-w-5xl mx-auto py-20 border-t border-[#17231D]/10">

          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.25em] opacity-50">
              INSIDE PACKLAB
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Design. Simulate. Optimize. Explain.
            </h2>

            <p className="max-w-2xl mx-auto mt-5 text-[#17231D]/60">
              Turn food characteristics and storage conditions into
              practical packaging designs with engineering-backed reasoning.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-5 mt-12">

            <Feature
              icon={<Box size={20} />}
              title="DESIGN"
              text="Build a packaging recipe around the food."
            />

            <Feature
              icon={<FlaskConical size={20} />}
              title="SIMULATE"
              text="Explore storage and packaging scenarios."
            />

            <Feature
              icon={<Sparkles size={20} />}
              title="OPTIMIZE"
              text="Balance performance, cost and sustainability."
            />

            <Feature
              icon={<Leaf size={20} />}
              title="EXPLAIN"
              text="Understand why each recommendation was made."
            />

          </div>
        </section>

        {/* FINAL CTA */}
        <section className="max-w-4xl mx-auto py-24 text-center">

          <div className="bg-[#17231D] text-white rounded-[2.5rem] px-8 py-16 md:px-16">

            <p className="text-[#8FAF62] text-xs font-bold tracking-[0.25em]">
              READY TO EXPERIMENT?
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Step into the lab.
            </h2>

            <p className="text-white/60 max-w-lg mx-auto mt-5">
              Create your first intelligent food packaging design with
              PackLab.
            </p>

            <button
              onClick={() => navigate("/login")}
              className="mt-8 inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#8FAF62] text-[#17231D] font-bold hover:scale-[1.03] transition"
            >
              ENTER PACKLAB
              <ArrowRight size={18} />
            </button>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="px-8 md:px-14 py-8 border-t border-[#17231D]/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-3 text-sm text-[#17231D]/45">
          <span>© 2026 PackLab</span>
          <span>Intelligent Food Packaging Design Lab</span>
        </div>
      </footer>

    </div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-[#17231D]/10 hover:-translate-y-1 transition">
      <div className="w-10 h-10 rounded-2xl bg-[#F7F4EC] flex items-center justify-center">
        {icon}
      </div>

      <h3 className="font-bold text-sm tracking-wider mt-5">
        {title}
      </h3>

      <p className="text-sm text-[#17231D]/55 mt-2 leading-relaxed">
        {text}
      </p>
    </div>
  );
}
import {
  ArrowRight,
  Beaker,
  BookOpen,
  Bot,
  Boxes,
  ChevronRight,
  CircleDot,
  FlaskConical,
  Leaf,
  MessageCircle,
  Package,
  Sparkles,
  TestTube2,
  Trophy,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F4EC] text-[#17231D]">
      {/* Background atmosphere */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8FAF62]/10 blur-3xl animate-[floatSlow_10s_ease-in-out_infinite]" />

        <div className="absolute right-[-120px] top-40 h-96 w-96 rounded-full bg-[#E7A46B]/10 blur-3xl animate-[floatSlow_13s_ease-in-out_infinite_reverse]" />

        <div className="absolute bottom-[-160px] left-[35%] h-96 w-96 rounded-full bg-[#6FA7A0]/10 blur-3xl animate-[floatSlow_15s_ease-in-out_infinite]" />

        <div className="absolute left-[12%] top-[24%] h-2 w-2 rounded-full bg-[#8FAF62]/60 animate-ping" />

        <div className="absolute right-[18%] top-[18%] h-1.5 w-1.5 rounded-full bg-[#E7A46B]/70 animate-pulse" />

        <div className="absolute right-[30%] bottom-[22%] h-2 w-2 rounded-full bg-[#6FA7A0]/60 animate-pulse" />
      </div>

      {/* Navigation */}
      <header className="relative z-20 border-b border-[#17231D]/8 bg-[#F7F4EC]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-5 lg:px-10">
          <button
            onClick={() => navigate("/dashboard")}
            className="group flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#17231D] text-white shadow-lg shadow-[#17231D]/10 transition duration-300 group-hover:rotate-6 group-hover:scale-105">
              <FlaskConical size={19} />
            </div>

            <div className="text-left">
              <p className="text-lg font-black tracking-tight">
                PACKLAB
              </p>

              <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#8A877D]">
                Food Packaging Intelligence
              </p>
            </div>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/history")}
              className="hidden rounded-xl px-4 py-2 text-sm font-bold text-[#6E6B62] transition hover:bg-white hover:text-[#17231D] md:block"
            >
              Journal
            </button>

            <button
              onClick={() => navigate("/reports")}
              className="hidden rounded-xl px-4 py-2 text-sm font-bold text-[#6E6B62] transition hover:bg-white hover:text-[#17231D] md:block"
            >
              Reports
            </button>

            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-[#17231D]/10 bg-white text-sm font-black shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              P
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <div className="relative z-10 mx-auto max-w-[1500px] px-6 py-8 lg:px-10 lg:py-10">

        {/* Status strip */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8FAF62]/60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#8FAF62]" />
            </span>

            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#77746A]">
              PackLab Lab Online
            </span>
          </div>

          <span className="hidden text-xs font-bold text-[#9A978D] sm:block">
            Engineering engine v0.1
          </span>
        </div>

        {/* Hero */}
        <section className="group relative overflow-hidden rounded-[36px] bg-[#17231D] p-7 text-white shadow-[0_30px_80px_rgba(23,35,29,0.16)] transition duration-500 hover:shadow-[0_40px_100px_rgba(23,35,29,0.22)] lg:p-12">

          {/* Animated glow */}
          <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#8FAF62]/20 blur-3xl transition duration-700 group-hover:bg-[#8FAF62]/30" />

          <div className="pointer-events-none absolute bottom-[-180px] right-[20%] h-96 w-96 rounded-full bg-[#E7A46B]/10 blur-3xl animate-[floatSlow_12s_ease-in-out_infinite]" />

          {/* Decorative rings */}
          <div className="pointer-events-none absolute right-10 top-10 hidden h-48 w-48 rounded-full border border-white/10 lg:block animate-[spinSlow_30s_linear_infinite]" />

          <div className="pointer-events-none absolute right-20 top-20 hidden h-28 w-28 rounded-full border border-[#8FAF62]/20 lg:block animate-[spinSlow_20s_linear_infinite_reverse]" />

          <div className="relative max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#B9C9A0] backdrop-blur">
              <Sparkles size={13} />
              Intelligent Packaging Design Lab
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-7xl">
              What are we
              <span className="block text-[#A9BE87]">
                packaging today?
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/65 lg:text-lg">
              Turn food properties and storage conditions into
              packaging designs, simulations, material choices and
              explainable engineering recommendations.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/food-profile")}
                className="group/btn inline-flex items-center gap-3 rounded-2xl bg-[#A9BE87] px-6 py-3.5 text-sm font-black text-[#17231D] shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-[#BDD099] hover:shadow-xl"
              >
                <Package size={17} />
                Start a new design

                <ArrowRight
                  size={16}
                  className="transition duration-300 group-hover/btn:translate-x-1"
                />
              </button>

              <button
                onClick={() => navigate("/copilot")}
                className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 px-6 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-white/10"
              >
                <Bot size={17} />
                Ask Lab Assistant
              </button>
            </div>
          </div>

          {/* Hero lab visualization */}
          <div className="absolute bottom-8 right-10 hidden h-44 w-44 lg:block">
            <div className="absolute inset-0 rounded-full border border-white/8 animate-[pulseSoft_4s_ease-in-out_infinite]" />

            <div className="absolute inset-5 rounded-full border border-[#8FAF62]/20" />

            <div className="absolute inset-10 flex items-center justify-center rounded-full bg-[#8FAF62]/10 backdrop-blur">
              <Beaker
                size={48}
                strokeWidth={1.2}
                className="text-[#A9BE87] animate-[floatSmall_4s_ease-in-out_infinite]"
              />
            </div>

            <span className="absolute right-2 top-8 h-2 w-2 rounded-full bg-[#A9BE87] animate-pulse" />
            <span className="absolute bottom-7 left-7 h-1.5 w-1.5 rounded-full bg-[#E7A46B] animate-ping" />
          </div>
        </section>

        {/* Copilot */}
        <section className="mt-7 grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">

          <button
            onClick={() => navigate("/copilot")}
            className="group relative overflow-hidden rounded-[30px] border border-[#17231D]/8 bg-white p-7 text-left shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(23,35,29,0.10)]"
          >
            <div className="absolute right-[-50px] top-[-50px] h-40 w-40 rounded-full bg-[#8FAF62]/10 blur-2xl transition duration-500 group-hover:bg-[#8FAF62]/20" />

            <div className="relative flex items-start justify-between gap-6">
              <div>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E6EDD7] text-[#4E6537] transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <Bot size={20} />
                </div>

                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8FAF62]">
                  PackLab Copilot
                </p>

                <h2 className="mt-2 text-2xl font-black tracking-tight">
                  Your packaging lab assistant.
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-6 text-[#77746A]">
                  Ask why a material was selected, change the design,
                  compare alternatives or explore what-if scenarios.
                </p>
              </div>

              <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#F4F1E9] transition duration-300 group-hover:bg-[#17231D] group-hover:text-white sm:flex">
                <ArrowRight size={17} />
              </div>
            </div>

            <div className="relative mt-6 flex flex-wrap gap-2">
              {[
                "Why this material?",
                "Make it cheaper",
                "Eco alternative",
                "Increase shelf life",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#17231D]/8 bg-[#F8F6F0] px-3 py-1.5 text-[11px] font-bold text-[#6E6B62] transition group-hover:border-[#8FAF62]/20"
                >
                  {item}
                </span>
              ))}
            </div>
          </button>

          {/* Lab pulse */}
          <div className="relative overflow-hidden rounded-[30px] bg-[#E8EFE0] p-7">
            <div className="absolute right-[-40px] top-[-40px] h-32 w-32 rounded-full bg-[#8FAF62]/20 blur-2xl" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#5F704B]">
                  Lab Activity
                </p>

                <CircleDot
                  size={18}
                  className="animate-pulse text-[#789451]"
                />
              </div>

              <p className="mt-6 text-3xl font-black">
                Ready
              </p>

              <p className="mt-2 text-sm leading-6 text-[#65705D]">
                Your engineering workspace is ready for the next
                packaging experiment.
              </p>

              <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/70">
                <div className="h-full w-[78%] rounded-full bg-[#8FAF62] animate-[progressGlow_3s_ease-in-out_infinite]" />
              </div>

              <div className="mt-3 flex justify-between text-[10px] font-bold uppercase tracking-wider text-[#79816F]">
                <span>Engine online</span>
                <span>Ready</span>
              </div>
            </div>
          </div>
        </section>

        {/* Lab modules */}
        <section className="mt-10">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8FAF62]">
                Your laboratory
              </p>

              <h2 className="mt-1 text-2xl font-black tracking-tight">
                Build. Test. Compare.
              </h2>
            </div>

            <span className="hidden text-xs font-bold text-[#99968D] sm:block">
              04 core modules
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <LabCard
              number="01"
              icon={FlaskConical}
              title="Design Studio"
              text="Turn a food profile into a complete packaging recipe."
              tone="green"
              onClick={() => navigate("/food-profile")}
            />

            <LabCard
              number="02"
              icon={TestTube2}
              title="Test Kitchen"
              text="Explore how temperature, humidity and materials affect freshness."
              tone="orange"
              onClick={() => navigate("/simulator")}
            />

            <LabCard
              number="03"
              icon={Trophy}
              title="Design Battle"
              text="Compare packaging concepts across performance, cost and sustainability."
              tone="berry"
              onClick={() => navigate("/compare")}
            />

            <LabCard
              number="04"
              icon={Boxes}
              title="Material Pantry"
              text="Explore the materials PackLab can use in your designs."
              tone="teal"
              onClick={() => navigate("/materials")}
            />
          </div>
        </section>

        {/* Bottom workspace */}
        <section className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Recent experiment */}
          <div className="rounded-[30px] border border-[#17231D]/8 bg-white p-7 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8FAF62]">
                  Design Journal
                </p>

                <h2 className="mt-1 text-xl font-black">
                  Continue experimenting
                </h2>
              </div>

              <button
                onClick={() => navigate("/history")}
                className="flex items-center gap-1 text-xs font-black text-[#77746A] transition hover:text-[#17231D]"
              >
                View journal
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="mt-6 overflow-hidden rounded-[24px] bg-[#F6F3EB] transition duration-300 hover:bg-[#F0EDE4]">
              <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDE8CB] text-[#58713D]">
                    <Package size={23} />
                  </div>

                  <div>
                    <p className="font-black">
                      Fresh Produce Packaging
                    </p>

                    <p className="mt-1 text-xs text-[#858176]">
                      PET / PE · Chilled · MAP compatible
                    </p>
                  </div>
                </div>

                <div className="flex gap-8">
                  <Metric label="Shelf life" value="16 days" />
                  <Metric label="Barrier" value="Medium" />
                  <Metric label="Cost" value="Medium" />
                </div>
              </div>
            </div>
          </div>

          {/* Storage snapshot */}
          <div className="relative overflow-hidden rounded-[30px] bg-[#17231D] p-7 text-white">
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#6FA7A0]/15 blur-2xl" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#A9BE87]">
                    Environment
                  </p>

                  <h2 className="mt-1 text-xl font-black">
                    Storage snapshot
                  </h2>
                </div>

                <Leaf
                  size={21}
                  className="text-[#A9BE87] animate-[floatSmall_4s_ease-in-out_infinite]"
                />
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <DarkMetric label="Temperature" value="4°C" />
                <DarkMetric label="Humidity" value="90%" />
                <DarkMetric label="Storage" value="Chilled" />
                <DarkMetric label="Transport" value="Refrigerated" />
              </div>

              <button
                onClick={() => navigate("/scenarios")}
                className="mt-6 flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-xs font-bold transition hover:bg-white/10"
              >
                Explore what-if scenarios
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>

        {/* Footer tools */}
        <section className="mt-6 grid gap-4 sm:grid-cols-2">
          <MiniTool
            icon={BookOpen}
            title="Design Journal"
            text="Review previous packaging experiments."
            onClick={() => navigate("/history")}
          />

          <MiniTool
            icon={MessageCircle}
            title="Lab Reports"
            text="Generate engineering-ready packaging reports."
            onClick={() => navigate("/reports")}
          />
        </section>

        <footer className="pb-8 pt-10 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#AAA69C]">
          PackLab · Intelligent Food Packaging Design Lab
        </footer>
      </div>

      {/* Animation definitions */}
      <style>{`
        @keyframes floatSlow {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -18px, 0);
          }
        }

        @keyframes floatSmall {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes spinSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulseSoft {
          0%, 100% {
            transform: scale(1);
            opacity: 0.45;
          }
          50% {
            transform: scale(1.08);
            opacity: 0.8;
          }
        }

        @keyframes progressGlow {
          0%, 100% {
            opacity: 0.7;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </main>
  );
}

function LabCard({
  number,
  icon: Icon,
  title,
  text,
  tone,
  onClick,
}) {
  const tones = {
    green: {
      icon: "bg-[#E2EBCF] text-[#58713D]",
      hover: "group-hover:bg-[#D6E4BD]",
    },
    orange: {
      icon: "bg-[#F6E4D4] text-[#A96738]",
      hover: "group-hover:bg-[#F0D5BF]",
    },
    berry: {
      icon: "bg-[#F2DDE0] text-[#98515A]",
      hover: "group-hover:bg-[#EACDD2]",
    },
    teal: {
      icon: "bg-[#DCEBE8] text-[#4F807A]",
      hover: "group-hover:bg-[#CFE3DF]",
    },
  };

  const selected = tones[tone];

  return (
    <button
      onClick={onClick}
      className="group relative overflow-hidden rounded-[28px] border border-[#17231D]/8 bg-white p-6 text-left shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(23,35,29,0.10)]"
    >
      <div className="absolute right-[-35px] top-[-35px] h-28 w-28 rounded-full bg-[#8FAF62]/5 blur-2xl opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="relative">
        <div className="mb-6 flex items-center justify-between">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-2xl transition duration-500 group-hover:scale-110 group-hover:rotate-3 ${selected.icon} ${selected.hover}`}
          >
            <Icon size={20} />
          </div>

          <span className="text-[10px] font-black tracking-widest text-[#B2AFA6]">
            {number}
          </span>
        </div>

        <h3 className="text-lg font-black">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-[#858176]">
          {text}
        </p>

        <div className="mt-6 flex items-center gap-1 text-xs font-black text-[#6F6B62] transition duration-300 group-hover:gap-2 group-hover:text-[#17231D]">
          Open module
          <ArrowRight size={14} />
        </div>
      </div>
    </button>
  );
}

function Metric({ label, value }) {
  return (
    <div>
      <p className="text-[9px] font-black uppercase tracking-wider text-[#99958A]">
        {label}
      </p>

      <p className="mt-1 text-sm font-black">
        {value}
      </p>
    </div>
  );
}

function DarkMetric({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
      <p className="text-[9px] font-black uppercase tracking-wider text-white/40">
        {label}
      </p>

      <p className="mt-1 text-sm font-black">
        {value}
      </p>
    </div>
  );
}

function MiniTool({
  icon: Icon,
  title,
  text,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="group flex items-center justify-between rounded-[24px] border border-[#17231D]/8 bg-white p-5 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1EEE5] text-[#6F6B62] transition duration-300 group-hover:bg-[#17231D] group-hover:text-white">
          <Icon size={18} />
        </div>

        <div>
          <p className="font-black">{title}</p>

          <p className="mt-1 text-xs text-[#858176]">
            {text}
          </p>
        </div>
      </div>

      <ArrowRight
        size={16}
        className="text-[#AAA69C] transition duration-300 group-hover:translate-x-1 group-hover:text-[#17231D]"
      />
    </button>
  );
}
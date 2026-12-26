import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUp,
  Bot,
  CheckCircle2,
  ChevronRight,
  FlaskConical,
  Leaf,
  MessageCircle,
  Package,
  RefreshCw,
  Sparkles,
  Wind,
} from "lucide-react";

import { chatWithCopilot } from "../../services/api";

export default function Copilot() {
  const navigate = useNavigate();
  const location = useLocation();

  const context = location.state?.context || null;

  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      text: context
        ? `I've loaded the ${
            context.commodityType || "food"
          } packaging experiment. Ask me why the engine selected the current structure, explore a sustainable alternative, investigate a storage condition, or discuss the target shelf life.`
        : "Welcome to the PackLab. I can help you understand packaging recommendations, explore alternatives, compare materials, and investigate what-if scenarios.",
    },
  ]);

  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const quickActions = [
    "Why was this material selected?",
    "Make this more sustainable",
    "What if temperature increases?",
    "Can we increase shelf life?",
  ];

  const sendMessage = async (message = input) => {
    const clean = message.trim();

    if (!clean || sending) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      text: clean,
    };

    const currentHistory = [
      ...messages,
      userMessage,
    ];

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    setInput("");
    setSending(true);

    try {
      const result = await chatWithCopilot({
        message: clean,
        context,
        history: currentHistory,
      });

      if (!result?.success) {
        throw new Error(
          result?.message ||
            "PackLab Copilot failed to respond."
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          text:
            result.message ||
            "I received the request, but no response was returned.",
        },
      ]);
    } catch (error) {
      console.error(
        "❌ Copilot request failed:",
        error
      );

      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "I couldn't connect to the PackLab AI service.";

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          text: errorMessage,
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F4EC] text-[#17231D]">
      {/* Atmospheric background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[#8FAF62]/10 blur-3xl animate-[copilotFloat_12s_ease-in-out_infinite]" />

        <div className="absolute right-[-140px] top-[25%] h-[420px] w-[420px] rounded-full bg-[#6FA7A0]/10 blur-3xl animate-[copilotFloat_15s_ease-in-out_infinite_reverse]" />

        <div className="absolute bottom-[-150px] left-[40%] h-[380px] w-[380px] rounded-full bg-[#E7A46B]/10 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-20 border-b border-[#17231D]/8 bg-[#F7F4EC]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 lg:px-8">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#17231D] text-white shadow-lg transition hover:scale-105">
              <ArrowLeft size={18} />
            </div>

            <div className="text-left">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#8FAF62]">
                PackLab
              </p>

              <p className="text-lg font-black">
                Lab Assistant
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2 rounded-full border border-[#8FAF62]/20 bg-[#E8EFDE] px-3 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-[#8FAF62]/50" />

              <span className="relative h-2 w-2 rounded-full bg-[#8FAF62]" />
            </span>

            <span className="text-[9px] font-black uppercase tracking-wider text-[#597044]">
              Copilot Online
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <div className="relative z-10 mx-auto max-w-[1500px] px-5 py-6 lg:px-8 lg:py-8">
        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)_300px]">

          {/* LEFT SIDEBAR */}
          <aside className="hidden lg:block">
            <div className="sticky top-6 space-y-5">

              {/* Assistant card */}
              <div className="rounded-[30px] bg-[#17231D] p-6 text-white shadow-[0_25px_70px_rgba(23,35,29,0.16)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#A9BE87]/15 text-[#A9BE87]">
                  <FlaskConical size={22} />
                </div>

                <p className="mt-6 text-[9px] font-black uppercase tracking-[0.2em] text-[#A9BE87]">
                  Lab Assistant
                </p>

                <h2 className="mt-2 text-2xl font-black">
                  Think with the lab.
                </h2>

                <p className="mt-3 text-xs leading-6 text-white/50">
                  Ask questions about the current packaging design,
                  explore alternatives, or investigate what-if scenarios.
                </p>

                <div className="mt-6 space-y-2">
                  <ContextItem
                    icon={Package}
                    label="Packaging engine"
                    value="Connected"
                  />

                  <ContextItem
                    icon={Wind}
                    label="Scenario analysis"
                    value="Ready"
                  />

                  <ContextItem
                    icon={Leaf}
                    label="Sustainability"
                    value="Available"
                  />
                </div>
              </div>

              {/* Current experiment */}
              {context && (
                <div className="rounded-[30px] border border-[#17231D]/8 bg-white p-5 shadow-sm">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#8FAF62]">
                    Current experiment
                  </p>

                  <h3 className="mt-2 text-xl font-black">
                    {context.commodityType || "Food"}
                  </h3>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <MiniValue
                      label="Moisture"
                      value={
                        context.moistureContent !== undefined
                          ? `${context.moistureContent}%`
                          : "—"
                      }
                    />

                    <MiniValue
                      label="pH"
                      value={
                        context.pH !== undefined
                          ? context.pH
                          : "—"
                      }
                    />

                    <MiniValue
                      label="Shelf life"
                      value={
                        context.desiredShelfLife !== undefined
                          ? `${context.desiredShelfLife}d`
                          : "—"
                      }
                    />

                    <MiniValue
                      label="Temp"
                      value={
                        context.storageTemperature !== undefined
                          ? `${context.storageTemperature}°C`
                          : "—"
                      }
                    />
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* CHAT */}
          <section className="flex min-h-[calc(100vh-145px)] flex-col overflow-hidden rounded-[34px] border border-[#17231D]/8 bg-white shadow-[0_25px_90px_rgba(23,35,29,0.07)]">

            {/* Chat header */}
            <div className="border-b border-[#17231D]/7 px-5 py-5 sm:px-7">
              <div className="flex items-center gap-4">

                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#17231D] text-[#C5D3AF]">
                  <Bot size={23} />

                  <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-[#8FAF62]">
                    <CheckCircle2
                      size={9}
                      className="text-white"
                    />
                  </span>
                </div>

                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#8FAF62]">
                    PackLab Copilot
                  </p>

                  <h1 className="text-xl font-black">
                    Packaging intelligence, conversationally.
                  </h1>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-7 sm:px-7">
              {messages.map((message) => (
                <Message
                  key={message.id}
                  message={message}
                />
              ))}

              {/* Loading */}
              {sending && (
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#17231D] text-[#A9BE87]">
                    <Bot size={16} />
                  </div>

                  <div className="rounded-2xl rounded-tl-md bg-[#F1F3EC] px-4 py-3">
                    <div className="flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8FAF62]" />

                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8FAF62] [animation-delay:150ms]" />

                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8FAF62] [animation-delay:300ms]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-[#17231D]/7 px-5 pt-4 sm:px-7">

              {/* Quick actions */}
              <div className="flex gap-2 overflow-x-auto pb-3">
                {quickActions.map((action) => (
                  <button
                    key={action}
                    onClick={() => sendMessage(action)}
                    disabled={sending}
                    className="shrink-0 rounded-full border border-[#DEDAD0] bg-[#FFFDF8] px-3 py-2 text-[10px] font-bold text-[#68655D] transition hover:border-[#8FAF62] hover:bg-[#EFF4E8] hover:text-[#4F663C] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {action}
                  </button>
                ))}
              </div>

              {/* Message box */}
              <div className="relative mb-5 rounded-[24px] border border-[#DEDAD0] bg-[#FFFDF8] p-2 transition focus-within:border-[#8FAF62] focus-within:shadow-[0_0_0_4px_rgba(143,175,98,0.10)]">

                <textarea
                  value={input}
                  onChange={(e) =>
                    setInput(e.target.value)
                  }
                  onKeyDown={(e) => {
                    if (
                      e.key === "Enter" &&
                      !e.shiftKey
                    ) {
                      e.preventDefault();

                      sendMessage();
                    }
                  }}
                  rows={2}
                  placeholder="Ask the lab anything about this packaging design..."
                  className="w-full resize-none bg-transparent px-3 py-2 text-sm font-medium outline-none placeholder:text-[#AAA69C]"
                />

                <div className="flex items-center justify-between px-2 pb-1">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[#AAA69C]">
                    Enter to send
                  </span>

                  <button
                    onClick={() => sendMessage()}
                    disabled={
                      !input.trim() ||
                      sending
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#17231D] text-white transition hover:scale-105 hover:bg-[#26382D] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ArrowUp size={17} />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* RIGHT SIDEBAR */}
          <aside className="hidden lg:block">
            <div className="sticky top-6 space-y-5">

              {/* Quick tools */}
              <div className="rounded-[30px] border border-[#17231D]/8 bg-white p-5 shadow-sm">

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2E6] text-[#64804B]">
                    <Sparkles size={17} />
                  </div>

                  <div>
                    <p className="text-[9px] font-black uppercase tracking-wider text-[#AAA69C]">
                      Quick tools
                    </p>

                    <h3 className="font-black">
                      Run an experiment
                    </h3>
                  </div>
                </div>

                <div className="mt-5 space-y-2">

                  <ToolButton
                    icon={RefreshCw}
                    title="What-if scenario"
                    description="Change conditions"
                    onClick={() =>
                      navigate("/scenarios")
                    }
                  />

                  <ToolButton
                    icon={Package}
                    title="Material Pantry"
                    description="Explore materials"
                    onClick={() =>
                      navigate("/materials")
                    }
                  />

                  <ToolButton
                    icon={Wind}
                    title="Test Kitchen"
                    description="Simulate packaging"
                    onClick={() =>
                      navigate("/simulator")
                    }
                  />

                  <ToolButton
                    icon={MessageCircle}
                    title="Compare designs"
                    description="Battle alternatives"
                    onClick={() =>
                      navigate("/compare")
                    }
                  />
                </div>
              </div>

              {/* Principle */}
              <div className="rounded-[30px] bg-[#E9F0DE] p-5">
                <div className="flex items-center gap-2 text-[#5E7745]">
                  <CheckCircle2 size={17} />

                  <span className="text-[9px] font-black uppercase tracking-[0.15em]">
                    Lab principle
                  </span>
                </div>

                <p className="mt-3 text-sm font-black leading-6 text-[#415331]">
                  AI explains the recommendation.
                  The PackLab engineering engine provides
                  the recommendation.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Animation */}
      <style>{`
        @keyframes copilotFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }

          50% {
            transform: translate3d(0, -20px, 0);
          }
        }
      `}</style>
    </main>
  );
}


/* =========================================================
   MESSAGE
========================================================= */

function Message({ message }) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-[22px] rounded-br-md bg-[#17231D] px-5 py-4 text-sm leading-6 text-white shadow-lg">
          {message.text}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#17231D] text-[#A9BE87]">
        <Bot size={16} />
      </div>

      <div className="max-w-[85%] rounded-[22px] rounded-tl-md bg-[#F1F3EC] px-5 py-4 text-sm leading-7 text-[#4F4D47]">
        {message.text}
      </div>
    </div>
  );
}


/* =========================================================
   LEFT CONTEXT ITEM
========================================================= */

function ContextItem({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white/[0.06] p-3">
      <div className="flex items-center gap-3">
        <Icon
          size={14}
          className="text-[#A9BE87]"
        />

        <span className="text-xs font-bold text-white/60">
          {label}
        </span>
      </div>

      <span className="text-[9px] font-black uppercase text-[#A9BE87]">
        {value}
      </span>
    </div>
  );
}


/* =========================================================
   CURRENT EXPERIMENT VALUE
========================================================= */

function MiniValue({
  label,
  value,
}) {
  return (
    <div className="rounded-xl bg-[#F6F3EC] p-3">
      <p className="text-[8px] font-black uppercase tracking-wider text-[#AAA69C]">
        {label}
      </p>

      <p className="mt-1 text-xs font-black">
        {value}
      </p>
    </div>
  );
}


/* =========================================================
   RIGHT SIDEBAR TOOL
========================================================= */

function ToolButton({
  icon: Icon,
  title,
  description,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="group flex w-full items-center gap-3 rounded-2xl border border-transparent p-3 text-left transition hover:border-[#DCE5CF] hover:bg-[#F2F5EC]"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F1EFE8] text-[#747169] transition group-hover:bg-[#E3ECD7] group-hover:text-[#5D7645]">
        <Icon size={15} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-black">
          {title}
        </p>

        <p className="mt-0.5 text-[9px] font-bold text-[#AAA69C]">
          {description}
        </p>
      </div>

      <ChevronRight
        size={14}
        className="text-[#C3BFB5] transition group-hover:translate-x-1 group-hover:text-[#6C8750]"
      />
    </button>
  );
}
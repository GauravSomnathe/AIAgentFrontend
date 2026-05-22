import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import ChatBox from "./components/ChatBox";
import ThreeScene from "./components/ThreeScene";

const suggestions = [
  "Explain RAG",
  "Help me with coding",
  "Build a prompt template",
];

const stats = [
  { label: "Response speed", value: "120ms", description: "Instant AI replies" },
  { label: "Knowledge base", value: "24/7", description: "Always available" },
  { label: "Voice mode", value: "Enabled", description: "Hands-free chat" },
];

const features = [
  { title: "Insights", subtitle: "Realtime AI analytics" },
  { title: "Templates", subtitle: "Reusable prompt workflows" },
  { title: "Secure", subtitle: "Privacy-first conversational AI" },
];

const recentChats = [
  {
    title: "RAG deep dive",
    preview: "Search-augmented AI with documents...",
    time: "Today",
  },
  {
    title: "Prompt optimization",
    preview: "Create a better system prompt...",
    time: "Yesterday",
  },
  {
    title: "Deployment notes",
    preview: "Best server config for production...",
    time: "May 2",
  },
];

export default function App() {
  const [messages, setMessages] = useState([]);
  const [activeChat, setActiveChat] = useState("AI Assistant");
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  const speakText = (text) => {
    if (!voiceEnabled || typeof window === "undefined" || !window.speechSynthesis) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.volume = 1;
    utterance.rate = 1;
    utterance.pitch = 1.05;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const sendMessage = async (text) => {
    if (!text?.trim()) return;

    const newMessages = [...messages, { role: "user", text }];
    setMessages(newMessages);
    setIsTyping(true);

    try {
      const res = await axios.post("http://localhost:5000/ask", {
        query: text,
      });

      const aiMessage = { role: "ai", text: res.data.answer };
      setMessages([...newMessages, aiMessage]);
      if (aiMessage.text) speakText(aiMessage.text);
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "ai",
          text: "Sorry, I couldn't complete that request right now.",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const startNewChat = () => {
    setMessages([]);
    setActiveChat("AI Assistant");
  };

  return (
    <div className="relative min-h-screen overflow-hidden font-sans text-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.22),transparent_30%),linear-gradient(180deg,#020617,#02030a)]" />
      <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl animate-pulse" />
      <div className="absolute right-8 top-1/3 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl animate-pulse delay-2000" />
      <div className="relative z-10 px-4 py-6 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto grid min-h-[calc(100vh-48px)] max-w-[1520px] gap-6 lg:grid-cols-[360px_1fr]"
        >
          <aside className="flex flex-col rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-[0_32px_120px_-64px_rgba(15,23,42,0.8)] backdrop-blur-xl">
            <div className="mb-6 flex flex-col gap-5 rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">AI Assistant</p>
                  <h2 className="mt-2 text-3xl font-semibold text-white drop-shadow-[0_0_20px_rgba(59,130,246,0.45)]">Gemini Studio</h2>
                  <p className="mt-3 max-w-sm text-sm text-slate-400">A premium assistant built for fast, confident decision-making.</p>
                </div>
                <button
                  type="button"
                  onClick={startNewChat}
                  className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-[0_14px_35px_-18px_rgba(56,189,248,0.9)] transition hover:bg-cyan-400"
                >
                  Start new chat
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.8)] backdrop-blur-xl">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{stat.label}</p>
                    <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
                    <p className="mt-2 text-sm text-slate-400">{stat.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6 grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title} className="rounded-3xl border border-white/10 bg-slate-950/70 p-4 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.8)] backdrop-blur-xl">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{feature.title}</p>
                  <p className="mt-2 text-sm font-semibold text-white">{feature.subtitle}</p>
                </div>
              ))}
            </div>

            <div className="mb-6 rounded-3xl border border-white/10 bg-slate-950/60 p-4 shadow-inner shadow-black/25">
              <p className="text-sm text-slate-300">Try a quick prompt</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {suggestions.map((prompt) => (
                  <motion.button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-400/60 hover:bg-cyan-500/10"
                  >
                    {prompt}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="mb-6 rounded-3xl border border-white/10 bg-slate-950/80 p-4 shadow-inner shadow-black/25">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">3D Visual</p>
                  <p className="text-xs text-slate-500">Animated model powered by Three.js</p>
                </div>
              </div>
              <div className="h-56 overflow-hidden rounded-[1.5rem] bg-slate-950">
                <ThreeScene />
              </div>
            </div>

            <div className="mb-6 rounded-3xl border border-white/10 bg-slate-950/60 p-4 shadow-inner shadow-black/25">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-300">Voice assistant</p>
                  <p className="mt-1 text-xs text-slate-500">Speak your question and listen to Gemini's answers.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setVoiceEnabled((prev) => !prev)}
                  className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${voiceEnabled ? "bg-cyan-500 text-slate-950" : "bg-slate-800 text-slate-200 hover:bg-slate-700"}`}
                >
                  {voiceEnabled ? "Voice On" : "Voice Off"}
                </button>
              </div>
            </div>

            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Recent chats</p>
              <span className="rounded-full bg-slate-800/90 px-3 py-1 text-xs text-cyan-300">{recentChats.length}</span>
            </div>
            <div className="space-y-3 overflow-hidden">
              {recentChats.map((chat) => (
                <button
                  key={chat.title}
                    type="button"
                    onClick={() => setActiveChat(chat.title)}
                    className="group w-full rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-left transition hover:border-cyan-400/40 hover:bg-slate-900/80"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm font-semibold text-white">{chat.title}</h3>
                    <span className="text-xs text-slate-400">{chat.time}</span>
                  </div>
                  <p className="mt-2 max-h-10 overflow-hidden text-ellipsis text-sm text-slate-400">{chat.preview}</p>
                </button>
              ))}
            </div>

            <div className="mt-auto rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-5 text-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <div className="mb-3 flex items-center gap-3">
                <div className="h-12 w-12 rounded-3xl bg-gradient-to-br from-blue-500 to-violet-500 p-1">
                  <div className="h-full w-full rounded-3xl bg-slate-950" />
                </div>
                <div>
                  <p className="font-semibold text-white">Gaurav</p>
                  <p className="text-xs text-slate-400">Developer • AI enthusiast</p>
                </div>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-400">
                Tap any prompt to start a premium conversation.
              </div>
            </div>
          </aside>

          <main className="flex min-h-[calc(100vh-120px)] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_32px_120px_-64px_rgba(15,23,42,0.8)] backdrop-blur-xl">
            <div className="border-b border-white/10 bg-slate-950/70 p-6 backdrop-blur-xl">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/75">Gemini Pro</p>
                  <h2 className="text-3xl font-semibold text-white">Smooth, professional conversations</h2>
                  <p className="mt-2 max-w-2xl text-sm text-slate-400">This workspace is optimized for productivity, with clear context, fast prompts, and voice-enabled interactions.</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {stats.map((stat) => (
                    <div key={stat.label} className="rounded-3xl bg-slate-900/80 px-4 py-3 text-center text-sm text-slate-300 ring-1 ring-white/10">
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{stat.label}</p>
                      <p className="mt-2 text-lg font-semibold text-white">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <ChatBox
              messages={messages}
              sendMessage={sendMessage}
              isTyping={isTyping}
              activeChat={activeChat}
              voiceEnabled={voiceEnabled}
            />
          </main>
        </motion.div>
      </div>
    </div>
  );
}
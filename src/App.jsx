import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import ChatBox from "./components/ChatBox";

const suggestions = [
  "Explain RAG",
  "Help me with coding",
  "Build a prompt template",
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

  const sendMessage = async (text) => {
    if (!text?.trim()) return;

    const newMessages = [...messages, { role: "user", text }];
    setMessages(newMessages);
    setIsTyping(true);

    try {
      const res = await axios.post("http://localhost:5000/ask", {
        query: text,
      });

      setMessages([
        ...newMessages,
        { role: "ai", text: res.data.answer },
      ]);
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
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">AI Assistant</p>
                <h2 className="mt-2 text-3xl font-semibold text-white drop-shadow-[0_0_20px_rgba(59,130,246,0.45)]">Gemini Studio</h2>
              </div>
              <button className="rounded-3xl bg-slate-950/70 px-4 py-2 text-sm font-semibold text-cyan-200 shadow-[0_12px_40px_-20px_rgba(59,130,246,0.8)] transition hover:bg-cyan-500/20">
                New chat
              </button>
            </div>

            <div className="mb-6 rounded-3xl border border-white/10 bg-slate-950/60 p-4 shadow-inner shadow-black/25">
              <p className="text-sm text-slate-300">Try a quick prompt</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {suggestions.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-400/60 hover:bg-cyan-500/10"
                  >
                    {prompt}
                  </button>
                ))}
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
            <ChatBox messages={messages} sendMessage={sendMessage} isTyping={isTyping} activeChat={activeChat} />
          </main>
        </motion.div>
      </div>
    </div>
  );
}
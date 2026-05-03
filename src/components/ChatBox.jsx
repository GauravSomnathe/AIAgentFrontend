import { useState } from "react";
import { motion } from "framer-motion";
import Message from "./Message";
import TypingAnimation from "./TypingAnimation";

export default function ChatBox({ messages, sendMessage, isTyping, activeChat }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input?.trim()) return;
    sendMessage(input);
    setInput("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex h-full flex-col rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-[0_32px_120px_-64px_rgba(15,23,42,0.8)] backdrop-blur-xl"
    >
      <div className="mb-6 flex items-start justify-between gap-4 rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-5 shadow-inner shadow-black/20">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">Active thread</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{activeChat}</h3>
          <p className="mt-1 text-sm text-slate-400">Premium assistant with document-aware answers.</p>
        </div>
        <div className="rounded-3xl bg-slate-800/80 px-4 py-3 text-xs uppercase tracking-[0.25em] text-slate-300 ring-1 ring-white/10">
          Gemini deluxe
        </div>
      </div>

      <div className="relative mb-5 flex-1 overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="absolute inset-x-4 top-4 mx-auto h-px w-[calc(100%-3rem)] bg-white/5" />
        <div className="space-y-4 overflow-y-auto pr-2 pb-4">
          {messages.length === 0 ? (
            <div className="mt-12 grid place-items-center text-center text-sm text-slate-400">
              <p className="max-w-lg">
                Start the conversation with a question or choose one of the quick prompts.
              </p>
            </div>
          ) : (
            messages.map((msg, i) => <Message key={i} msg={msg} />)
          )}

          {isTyping && (
            <div className="flex items-center gap-3 rounded-3xl border border-cyan-400/20 bg-cyan-500/10 p-4 text-sm text-cyan-100">
              <TypingAnimation />
              <span>Gemini is typing...</span>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-4 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.75)]">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            className="flex-1 rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-200 outline-none placeholder:text-slate-500 focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-500/20"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message here..."
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            className="inline-flex items-center justify-center rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Send
          </button>
        </div>
      </div>
    </motion.div>
  );
}
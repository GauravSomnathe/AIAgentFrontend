import { motion } from "framer-motion";

export default function Message({ msg }) {
  const isUser = msg.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, x: isUser ? 50 : -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`group relative max-w-[78%] rounded-[1.75rem] p-5 text-sm shadow-[0_24px_45px_-28px_rgba(0,0,0,0.45)] transition ${
        isUser
          ? "ml-auto rounded-br-[0.75rem] bg-gradient-to-br from-cyan-400/15 to-sky-500/15 text-cyan-100 ring-1 ring-cyan-400/20"
          : "mr-auto rounded-bl-[0.75rem] bg-slate-900/90 text-slate-200 ring-1 ring-white/10"
      }`}
    >
      <div className="absolute -top-2 right-4 h-1.5 w-16 rounded-full bg-cyan-400/30 blur-xl" />
      <div className="mb-4 flex items-center gap-3">
        <div className={`grid h-10 w-10 place-items-center rounded-3xl text-sm font-semibold ${isUser ? "bg-cyan-500/15 text-cyan-300" : "bg-slate-800/70 text-slate-300"}`}>
          {isUser ? "U" : "G"}
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-slate-400">{isUser ? "You" : "Gemini"}</p>
          <p className="text-xs text-slate-500">{isUser ? "User message" : "Smart assistant"}</p>
        </div>
      </div>
      <p className="whitespace-pre-wrap break-words leading-7">{msg.text}</p>
    </motion.div>
  );
}

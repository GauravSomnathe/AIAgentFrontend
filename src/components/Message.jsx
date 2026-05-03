import { motion } from "framer-motion";

export default function Message({ msg }) {
  const isUser = msg.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, x: isUser ? 50 : -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`group max-w-[78%] rounded-[1.75rem] p-4 text-sm shadow-sm transition ${
        isUser
          ? "ml-auto rounded-br-[0.75rem] bg-gradient-to-br from-cyan-400/15 to-sky-500/15 text-cyan-100 ring-1 ring-cyan-400/20"
          : "rounded-bl-[0.75rem] bg-slate-900/90 text-slate-200 ring-1 ring-white/10"
      }`}
    >
      <div className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-slate-500">
        <span className={`inline-flex h-2.5 w-2.5 rounded-full ${isUser ? "bg-cyan-400" : "bg-slate-500"}`} />
        <span>{isUser ? "You" : "Gemini"}</span>
      </div>
      <p className="whitespace-pre-wrap break-words leading-7">{msg.text}</p>
    </motion.div>
  );
}
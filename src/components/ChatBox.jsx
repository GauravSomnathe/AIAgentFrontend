import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Message from "./Message";
import TypingAnimation from "./TypingAnimation";

const getSpeechRecognition = () =>
  typeof window !== "undefined" &&
  (window.SpeechRecognition || window.webkitSpeechRecognition || window.mozSpeechRecognition || window.msSpeechRecognition);

export default function ChatBox({ messages, sendMessage, isTyping, activeChat, voiceEnabled }) {
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState("");
  const recognitionRef = useRef(null);

  const SpeechRecognition = getSpeechRecognition();
  const micSupported = Boolean(SpeechRecognition);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const handleVoice = () => {
    if (!SpeechRecognition) {
      setVoiceStatus("Voice recognition is not supported in this browser.");
      return;
    }

    setVoiceStatus("");

    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setVoiceStatus("Listening... speak now.");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setVoiceStatus(`Heard: ${transcript}`);
      sendMessage(transcript);
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      setVoiceStatus(`Voice error: ${event.error}. Please allow microphone access.`);
    };

    recognition.onend = () => {
      setIsListening(false);
      if (!voiceStatus.startsWith("Heard:")) {
        setVoiceStatus("Voice capture ended. Tap the mic again to retry.");
      }
    };

    recognition.start();
  };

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
      <div className="mb-6 flex flex-col gap-4 rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-5 shadow-inner shadow-black/20 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">Active thread</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{activeChat}</h3>
          <p className="mt-1 text-sm text-slate-400">Premium assistant with fast, confident replies.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-100 ring-1 ring-cyan-500/20">
            Gemini deluxe
          </span>
          <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-violet-100 ring-1 ring-violet-500/20">
            {voiceEnabled ? "Voice output on" : "Voice output off"}
          </span>
        </div>
      </div>

      <div className="relative mb-5 flex-1 overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="absolute inset-x-4 top-4 mx-auto h-px w-[calc(100%-3rem)] bg-white/5" />
        <div className="space-y-4 overflow-y-auto pr-2 pb-4 chat-scrollbar">
          {messages.length === 0 ? (
            <div className="mt-12 grid place-items-center text-center text-sm text-slate-400">
              <p className="max-w-lg">Start with a question, tap a quick prompt, or speak directly using the mic.</p>
            </div>
          ) : (
            messages.map((msg, i) => <Message key={i} msg={msg} />)
          )}

          {isTyping && (
            <div className="flex items-center gap-3 rounded-3xl border border-cyan-400/20 bg-cyan-500/10 p-4 text-sm text-cyan-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <TypingAnimation />
              <span>Gemini is typing...</span>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-4 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.75)]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            className="flex-1 rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-200 outline-none placeholder:text-slate-500 focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-500/20"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={voiceEnabled ? "Type or speak your message..." : "Type your message here..."}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <motion.button
            type="button"
            onClick={handleVoice}
            disabled={!micSupported}
            whileHover={micSupported ? { scale: 1.02 } : undefined}
            whileTap={micSupported ? { scale: 0.97 } : undefined}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-3xl bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="text-base">🎙️</span>
            {isListening ? "Listening..." : micSupported ? "Voice Ask" : "No mic support"}
          </motion.button>
          <motion.button
            type="button"
            onClick={handleSend}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Send
          </motion.button>
        </div>
        {voiceStatus && (
          <p className="mt-3 text-sm text-slate-400">{voiceStatus}</p>
        )}
      </div>
    </motion.div>
  );
}

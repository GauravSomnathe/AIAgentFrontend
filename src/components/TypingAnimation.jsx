export default function TypingAnimation() {
  return (
    <div className="flex items-center gap-2">
      <span className="h-2.5 w-2.5 rounded-full bg-white/90 animate-pulse" />
      <span className="h-2.5 w-2.5 rounded-full bg-white/70 animate-pulse animation-delay-150" />
      <span className="h-2.5 w-2.5 rounded-full bg-white/50 animate-pulse animation-delay-300" />
    </div>
  );
}
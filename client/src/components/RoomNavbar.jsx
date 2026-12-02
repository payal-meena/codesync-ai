import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Play, Cpu, Copy, Check, ArrowLeft } from "lucide-react";

export default function RoomNavbar({
  roomTitle,
  roomId,
  language,
  onLanguageChange,
  onRunCode,
  onAIReview,
  isRunning,
  isAnalyzing,
  notification,
}) {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const copyRoomId = () => {
    navigator.clipboard.writeText(roomId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="h-13 shrink-0 bg-[#141417] border-b border-zinc-800/90 px-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate("/dashboard")}
          className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition cursor-pointer"
          title="Back to Dashboard"
        >
          <ArrowLeft size={16} />
        </button>
        <span className="text-zinc-700">|</span>
        <h1 className="text-sm font-semibold text-zinc-100">{roomTitle}</h1>

        <button
          onClick={copyRoomId}
          className="flex items-center gap-1.5 bg-[#0D0D0F] hover:bg-zinc-800/80 border border-zinc-800 px-2.5 py-1 rounded text-xs text-zinc-400 transition cursor-pointer"
        >
          <span className="font-mono text-zinc-200">{roomId}</span>
          {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
        </button>

        <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-0.5 rounded">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Connected
        </span>

        {notification && (
          <span className="text-xs bg-amber-500/10 text-amber-300 border border-amber-500/20 px-2.5 py-0.5 rounded">
            {notification}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <select
          value={language}
          onChange={onLanguageChange}
          className="bg-[#0D0D0F] border border-zinc-800 text-xs text-zinc-200 rounded-md px-3 py-1.5 focus:outline-none focus:border-zinc-600"
        >
          <option value="java">Java</option>
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="cpp">C++</option>
        </select>

        <button
          onClick={onRunCode}
          disabled={isRunning}
          className="flex items-center gap-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 disabled:opacity-50 px-3.5 py-1.5 rounded-md text-xs font-medium transition cursor-pointer"
        >
          <Play size={13} className="text-emerald-400" /> {isRunning ? "Running..." : "Run"}
        </button>

        <button
          onClick={onAIReview}
          disabled={isAnalyzing}
          className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 disabled:opacity-50 px-3.5 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer"
        >
          <Cpu size={13} /> {isAnalyzing ? "Evaluating..." : "Evaluate Code"}
        </button>
      </div>
    </header>
  );
}

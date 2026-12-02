import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Terminal, Plus, ArrowRight, LogOut } from "lucide-react";
import API from "../api/axiosInstance";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("java");
  const [joinId, setJoinId] = useState("");
  const navigate = useNavigate();

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post(
        "/api/rooms/create",
        { title, language },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      navigate(`/room/${data.roomId}`);
    } catch (err) {
      alert("Failed to create room");
    }
  };

  const handleJoinRoom = (e) => {
    e.preventDefault();
    if (joinId.trim()) navigate(`/room/${joinId.trim()}`);
  };

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-zinc-100 selection:bg-amber-500/30">
      {/* Top Bar */}
      <nav className="border-b border-zinc-800/90 bg-[#141417]">
        <div className="max-w-5xl mx-auto px-6 h-14 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <Terminal size={18} className="text-amber-400" />
            <span className="font-bold tracking-tight text-zinc-100">CodeSync</span>
            <span className="text-[11px] font-mono bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded">v1.0</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-medium text-zinc-200">{user?.name}</p>
              <p className="text-[11px] text-zinc-500 capitalize">{user?.role}</p>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100 bg-zinc-800/60 hover:bg-zinc-800 border border-zinc-700/60 px-3 py-1.5 rounded-lg text-xs transition cursor-pointer"
            >
              <LogOut size={14} /> Sign out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100">Interview Workspace</h1>
          <p className="text-sm text-zinc-500 mt-1">Create a live coding environment or join an active session via Room ID.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Create Room Card */}
          <div className="bg-[#141417] border border-zinc-800/90 p-6 rounded-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-amber-400 text-xs font-mono uppercase tracking-wider mb-3">
                <Plus size={14} /> New Session
              </div>
              <h2 className="text-lg font-semibold text-zinc-100 mb-4">Create Interview Room</h2>
              <form onSubmit={handleCreateRoom} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">Session Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Java DSA Round 1"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D0D0F] border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500/60"
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">Default Language</label>
                  <select
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D0D0F] border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-amber-500/60"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    <option value="java">Java (OpenJDK 21)</option>
                    <option value="javascript">JavaScript (Node/V8)</option>
                    <option value="python">Python 3.12</option>
                    <option value="cpp">C++ (GCC 14)</option>
                  </select>
                </div>
                <button className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 py-2.5 rounded-lg text-sm font-semibold transition cursor-pointer">
                  Launch Room
                </button>
              </form>
            </div>
          </div>

          {/* Join Room Card */}
          <div className="bg-[#141417] border border-zinc-800/90 p-6 rounded-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-3">
                <ArrowRight size={14} /> Collaborate
              </div>
              <h2 className="text-lg font-semibold text-zinc-100 mb-2">Join Existing Room</h2>
              <p className="text-xs text-zinc-500 mb-5 leading-relaxed">
                Paste the 8-character room identifier shared by your interviewer to sync your editor in real time.
              </p>
              <form onSubmit={handleJoinRoom} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">Room Identifier</label>
                  <input
                    type="text"
                    placeholder="e.g. 7254cbb3"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D0D0F] border border-zinc-800 font-mono text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-600"
                    onChange={(e) => setJoinId(e.target.value)}
                  />
                </div>
                <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer">
                  Connect to Room
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

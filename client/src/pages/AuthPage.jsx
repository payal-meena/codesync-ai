import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Terminal } from "lucide-react";
import API from "../api/axiosInstance";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "candidate" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
      const { data } = await API.post(`${endpoint}`, formData);
      login(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-zinc-100 flex items-center justify-center p-4 selection:bg-amber-500/30">
      <div className="bg-[#141417] border border-zinc-800/90 p-8 rounded-xl w-full max-w-md">
        <div className="flex items-center justify-center gap-2.5 mb-2">
          <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-400">
            <Terminal size={20} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100">CodeSync</h1>
        </div>
        <p className="text-zinc-500 text-center text-sm mb-7">
          {isLogin ? "Sign in to your developer workspace" : "Create an account to start interviewing"}
        </p>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-xs mb-5">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">Full Name</label>
                <input
                  type="text"
                  placeholder="Priya Sharma"
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D0D0F] border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500/60 transition"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">Account Role</label>
                <select
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D0D0F] border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-amber-500/60 transition"
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                >
                  <option value="candidate">Candidate</option>
                  <option value="interviewer">Interviewer</option>
                </select>
              </div>
            </>
          )}
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Email</label>
            <input
              type="email"
              placeholder="you@domain.com"
              required
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D0D0F] border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500/60 transition"
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              required
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#0D0D0F] border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500/60 transition"
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>
          <button className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 py-2.5 rounded-lg text-sm font-semibold transition cursor-pointer mt-2">
            {isLogin ? "Continue" : "Create Account"}
          </button>
        </form>

        <div className="border-t border-zinc-800/80 mt-6 pt-5 text-center">
          <p className="text-zinc-500 text-xs">
            {isLogin ? "Don't have an account? " : "Already registered? "}
            <button onClick={() => setIsLogin(!isLogin)} className="text-amber-400 hover:text-amber-300 font-medium cursor-pointer">
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

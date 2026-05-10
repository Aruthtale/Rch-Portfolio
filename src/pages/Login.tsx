import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import MagneticButton from "../components/MagneticButton";

export default function Login() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // We use a fixed admin email so the user only enters the password
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: "admin@arutha.com", // Change this in your Supabase dashboard
        password: password,
      });

      if (authError) throw authError;

      // Success animation then navigate
      setTimeout(() => {
        navigate("/admin");
      }, 1000);
    } catch (err: any) {
      setError(err.message || "Access Denied");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center p-6 font-jakarta relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(#F5F5DC 1px, transparent 1px),
            linear-gradient(90deg, #F5F5DC 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px"
        }}
      />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-parchment border-[4px] border-ink shadow-[12px_12px_0px_0px_#C5A059] p-8 md:p-12 relative overflow-hidden">
          {/* Header */}
          <div className="mb-10 text-center">
            <div className="inline-block px-3 py-1 bg-violet text-parchment font-black text-[10px] uppercase tracking-widest mb-4">
              Secured Vault
            </div>
            <h1 className="text-4xl font-black text-ink tracking-tighter uppercase">
              ADMIN<span className="text-gold">ACCESS</span>
            </h1>
            <p className="text-ink/40 text-xs mt-2 uppercase tracking-widest font-bold">
              Enter credentials to unlock system
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="block font-black text-[10px] uppercase tracking-widest text-ink/60">
                Master Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-5 py-4 bg-ink/5 border-[3px] border-ink font-bold text-ink placeholder:text-ink/20 focus:outline-none focus:shadow-[4px_4px_0px_0px_#121212] transition-all"
              />
            </div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="bg-red-500/10 border-l-4 border-red-500 p-3 text-red-600 text-xs font-bold uppercase tracking-tight"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <MagneticButton
              variant="default"
              cursorLabel={loading ? "..." : "UNLOCK"}
              className="w-full py-5 text-base"
              disabled={loading}
            >
              {loading ? "AUTHENTICATING..." : "UNLOCK TERMINAL →"}
            </MagneticButton>
          </form>

          {/* Footer Decoration */}
          <div className="mt-12 flex justify-between items-center opacity-30">
            <div className="flex gap-2">
               <div className="w-2 h-2 rounded-full bg-ink" />
               <div className="w-2 h-2 rounded-full bg-ink" />
               <div className="w-2 h-2 rounded-full bg-ink" />
            </div>
            <div className="text-[10px] font-black uppercase tracking-tighter">
              Ver: 1.0.4-Stable
            </div>
          </div>
        </div>

        {/* Floating accent */}
        <div className="absolute -top-6 -right-6 w-16 h-16 bg-gold border-[3px] border-ink -z-10 rotate-12" />
        <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-violet border-[3px] border-ink -z-10 -rotate-6" />
      </motion.div>
    </div>
  );
}

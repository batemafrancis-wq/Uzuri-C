import { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import AdminDashboard from '../components/admin/AdminDashboard';
import { Lock, Eye, EyeOff } from 'lucide-react';

export default function Admin() {
  const { isAdminLoggedIn, adminLogin } = useStore();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    await new Promise((r) => setTimeout(r, 800));
    const success = adminLogin(password);
    if (!success) {
      setError('Incorrect password. Please try again.');
    }
    setLoading(false);
  };

  if (isAdminLoggedIn) return <AdminDashboard />;

  return (
    <main className="min-h-screen pt-20 flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #1A1A1A 0%, #2D2418 100%)' }}>
      <div className="absolute inset-0 opacity-5">
        <img src="/images/uzuri-logo-bg.png" alt="" aria-hidden className="w-full h-full object-cover" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md px-6"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-full bg-[#C9A96E]/10 border border-[#C9A96E]/30 flex items-center justify-center mx-auto mb-5">
            <Lock size={24} className="text-[#C9A96E]" />
          </div>
          <h1 className="text-3xl font-display font-semibold text-white mb-2"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Admin Access
          </h1>
          <p className="text-white/40 text-sm">Sign in to manage your salon content</p>
        </div>

        <form onSubmit={handleLogin} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-sm p-8" aria-label="Admin login form">
          <div className="mb-6">
            <label htmlFor="admin-password" className="block text-xs tracking-widest uppercase text-white/40 mb-2">
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter admin password"
                className="w-full px-4 py-3 pr-12 bg-white/5 border border-white/10 rounded-sm text-white text-sm focus:outline-none focus:border-[#C9A96E] transition-colors placeholder:text-white/20"
                aria-describedby={error ? 'login-error' : undefined}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
                aria-label={showPass ? 'Hide password' : 'Show password'}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {error && (
              <p id="login-error" role="alert" className="text-red-400 text-xs mt-2">{error}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#C9A96E] text-[#1A1A1A] font-semibold text-sm tracking-widest uppercase rounded-sm hover:bg-[#E2C99A] transition-colors disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <p className="text-center text-white/20 text-xs mt-6">
            Default password: <span className="text-[#C9A96E]/60">uzuri2024</span>
          </p>
        </form>
      </motion.div>
    </main>
  );
}

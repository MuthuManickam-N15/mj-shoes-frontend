import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, authError, setAuthError } = useAuth();
  const navigate = useNavigate();

  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600)); // simulate API call
    const ok = login(email, password);
    setLoading(false);
    if (ok) navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-bgSection px-4 py-10">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="font-heading font-extrabold text-3xl text-primary">
            MJ <span className="text-accent">Shoes</span>
          </Link>
          <p className="text-textGray text-sm mt-1">Welcome back! Sign in to your account.</p>
        </div>

        {/* ── LOGIN FORM ── matches blueprint right panel */}
        <div className="bg-white border border-border rounded-2xl p-6 sm:p-8 shadow-card">
          <h2 className="font-heading font-bold text-xl text-primary mb-5">Sign In</h2>

          {authError && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3 mb-4">
              {authError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-primary mb-1.5">Email</label>
              <input
                type="email" value={email} onChange={e => { setEmail(e.target.value); setAuthError(''); }}
                placeholder="you@example.com" required
                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:border-accent"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-primary mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'} value={password}
                  onChange={e => { setPassword(e.target.value); setAuthError(''); }}
                  placeholder="Your password" required
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:border-accent pr-10"
                />
                <button type="button" onClick={() => setShowPass(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-textGray hover:text-primary text-xs">
                  {showPass ? 'Hide' : 'Show'}
                </button>
              </div>
              <div className="text-right mt-1">
                <a href="#" className="text-xs text-accent hover:underline">Forgot password?</a>
              </div>
            </div>

            {/* Login button — white bg + black border as per blueprint */}
            <button type="submit" disabled={loading}
              className="w-full border-2 border-primary text-primary font-heading font-bold py-3 rounded-xl
                         hover:bg-primary hover:text-white transition-colors disabled:opacity-60">
              {loading ? '⏳ Signing in…' : 'LOGIN'}
            </button>
          </form>

          {/* OR divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-border"/>
            <span className="text-xs text-textGray font-medium">OR</span>
            <div className="flex-1 h-px bg-border"/>
          </div>

          {/* Social login buttons — matches blueprint icons */}
          <div className="flex justify-center gap-3">
            {[
              { label: 'Google',    icon: 'G',  bg: 'bg-red-500'    },
              { label: 'Facebook',  icon: 'f',  bg: 'bg-blue-600'   },
              { label: 'Twitter',   icon: '𝕏',  bg: 'bg-black'      },
              { label: 'YouTube',   icon: '▶',  bg: 'bg-red-600'    },
              { label: 'Instagram', icon: '📷', bg: 'bg-pink-500'   },
              { label: 'LinkedIn',  icon: 'in', bg: 'bg-blue-700'   },
            ].map(({ label, icon, bg }) => (
              <button key={label} aria-label={`Login with ${label}`}
                className={`${bg} text-white w-9 h-9 rounded-full text-xs font-bold
                            hover:opacity-80 transition-opacity flex items-center justify-center`}>
                {icon}
              </button>
            ))}
          </div>

          {/* Switch to register */}
          <p className="text-center text-sm text-textGray mt-5">
            Don't have an account?{' '}
            <Link to="/register" className="text-accent font-semibold hover:underline">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

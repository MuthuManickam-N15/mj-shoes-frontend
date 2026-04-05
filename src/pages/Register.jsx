import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register, authError, setAuthError } = useAuth();
  const navigate = useNavigate();

  const [form, setForm]       = useState({ name: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [formError, setFormError] = useState('');

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setFormError(''); setAuthError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setFormError('Passwords do not match.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const ok = register(form.name, form.email, form.password);
    setLoading(false);
    if (ok) navigate('/');
  };

  const errorMsg = formError || authError;

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-bgSection px-4 py-10">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="font-heading font-extrabold text-3xl text-primary">
            MJ <span className="text-accent">Shoes</span>
          </Link>
          <p className="text-textGray text-sm mt-1">Create your account and start shopping.</p>
        </div>

        <div className="bg-white border border-border rounded-2xl p-6 sm:p-8 shadow-card">
          <h2 className="font-heading font-bold text-xl text-primary mb-5">Create Account</h2>

          {errorMsg && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3 mb-4">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-primary mb-1.5">Name</label>
              <input name="name" value={form.name} onChange={handleChange}
                placeholder="Your full name" required
                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:border-accent"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1.5">Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange}
                placeholder="you@example.com" required
                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:border-accent"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1.5">Password</label>
              <div className="relative">
                <input name="password" type={showPass ? 'text' : 'password'} value={form.password}
                  onChange={handleChange} placeholder="Min. 6 characters" required
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:border-accent pr-10"/>
                <button type="button" onClick={() => setShowPass(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-textGray hover:text-primary">
                  {showPass ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1.5">Confirm Password</label>
              <input name="confirm" type="password" value={form.confirm} onChange={handleChange}
                placeholder="Repeat password" required
                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:border-accent"/>
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-accent text-white font-heading font-bold py-3 rounded-xl
                         hover:bg-orange-600 transition-colors disabled:opacity-60">
              {loading ? '⏳ Creating account…' : 'SIGN UP'}
            </button>
          </form>

          {/* Social login */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-border"/>
            <span className="text-xs text-textGray">OR sign up with</span>
            <div className="flex-1 h-px bg-border"/>
          </div>
          <div className="flex justify-center gap-3">
            {[
              { label: 'Google',   icon: 'G',  bg: 'bg-red-500'  },
              { label: 'Facebook', icon: 'f',  bg: 'bg-blue-600' },
              { label: 'Twitter',  icon: '𝕏',  bg: 'bg-black'    },
            ].map(({ label, icon, bg }) => (
              <button key={label} aria-label={`Sign up with ${label}`}
                className={`${bg} text-white w-10 h-10 rounded-full text-sm font-bold
                            hover:opacity-80 transition-opacity flex items-center justify-center`}>
                {icon}
              </button>
            ))}
          </div>

          <p className="text-center text-sm text-textGray mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-accent font-semibold hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

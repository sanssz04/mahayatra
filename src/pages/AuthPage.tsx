import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MapPin, Eye, EyeOff, Mail, Lock, User, ArrowLeft } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import Toast from '../components/Toast';

type AuthMode = 'login' | 'signup' | 'forgot';

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const { login, signup, resetPassword } = useAuth();
  const navigate = useNavigate();

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === 'login') {
        await login(email, password);
        showToast('Welcome back! Redirecting...', 'success');
        setTimeout(() => navigate('/'), 1500);
      } else if (mode === 'signup') {
        if (password !== confirmPassword) {
          showToast('Passwords do not match', 'error');
          setLoading(false);
          return;
        }
        if (password.length < 6) {
          showToast('Password must be at least 6 characters', 'error');
          setLoading(false);
          return;
        }
        await signup(email, password, name);
        showToast('Account created successfully!', 'success');
        setTimeout(() => navigate('/'), 1500);
      } else {
        await resetPassword(email);
        showToast('Password reset email sent! Check your inbox.', 'success');
        setTimeout(() => setMode('login'), 3000);
      }
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      let message = 'An error occurred. Please try again.';
      if (error.code === 'auth/user-not-found') message = 'No account found with this email.';
      else if (error.code === 'auth/wrong-password') message = 'Incorrect password. Please try again.';
      else if (error.code === 'auth/invalid-credential') message = 'Invalid email or password. Please check and try again.';
      else if (error.code === 'auth/email-already-in-use') message = 'Email already registered. Please sign in.';
      else if (error.code === 'auth/weak-password') message = 'Password is too weak. Use at least 6 characters.';
      else if (error.code === 'auth/invalid-email') message = 'Invalid email address.';
      showToast(message, 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-stone-100 flex">
      {/* Left panel - decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200&q=80"
          alt="Maharashtra"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-orange-900/80 via-orange-800/60 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center">
              <MapPin className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-display text-2xl font-bold text-white">
              Maha<span className="text-orange-300">Yatra</span>
            </span>
          </div>
          <h2 className="font-display text-4xl font-bold text-white mb-4 leading-tight">
            Your Gateway to<br />Maharashtra's Magic
          </h2>
          <p className="text-orange-200 text-lg leading-relaxed max-w-md">
            Join thousands of travelers discovering the beauty, heritage, and culture of Maharashtra.
          </p>
          <div className="flex gap-6 mt-10">
            {['200+ Destinations', '50K+ Travelers', 'Free to Use'].map(item => (
              <div key={item} className="text-center">
                <p className="text-white font-semibold text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Back button */}
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>

          {/* Logo (mobile) */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-orange-500 rounded-xl flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-display text-xl font-bold">
              Maha<span className="text-orange-500">Yatra</span>
            </span>
          </div>

          {/* Card */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            {/* Header */}
            <div className="text-center mb-8">
              {mode === 'login' && (
                <>
                  <h1 className="font-display text-3xl font-bold text-gray-900">Welcome back</h1>
                  <p className="text-gray-500 mt-2">Sign in to continue your journey</p>
                </>
              )}
              {mode === 'signup' && (
                <>
                  <h1 className="font-display text-3xl font-bold text-gray-900">Create Account</h1>
                  <p className="text-gray-500 mt-2">Start your Maharashtra adventure</p>
                </>
              )}
              {mode === 'forgot' && (
                <>
                  <h1 className="font-display text-2xl font-bold text-gray-900">Reset Password</h1>
                  <p className="text-gray-500 mt-2">We'll send you a reset link</p>
                </>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name (signup only) */}
              {mode === 'signup' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      required
                      placeholder="Your full name"
                      className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    placeholder="your@email.com"
                    className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all bg-blue-50/30"
                  />
                </div>
              </div>

              {/* Password */}
              {mode !== 'forgot' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                      placeholder="••••••••"
                      className="w-full pl-11 pr-11 py-3.5 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {/* Confirm password */}
              {mode === 'signup' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      required
                      placeholder="••••••••"
                      className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              )}

              {/* Forgot password link */}
              {mode === 'login' && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-sm text-orange-500 hover:text-orange-600 font-medium"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold py-4 rounded-2xl transition-all shadow-md hover:shadow-lg mt-2"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {mode === 'login' ? 'Signing in...' : mode === 'signup' ? 'Creating account...' : 'Sending...'}
                  </span>
                ) : (
                  mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Create Account' : 'Send Reset Link'
                )}
              </button>
            </form>

            {/* Toggle mode */}
            <div className="text-center mt-6 text-sm text-gray-500">
              {mode === 'login' && (
                <>Don't have an account?{' '}
                  <button onClick={() => setMode('signup')} className="text-orange-500 font-semibold hover:text-orange-600">
                    Sign up
                  </button>
                </>
              )}
              {mode === 'signup' && (
                <>Already have an account?{' '}
                  <button onClick={() => setMode('login')} className="text-orange-500 font-semibold hover:text-orange-600">
                    Sign in
                  </button>
                </>
              )}
              {mode === 'forgot' && (
                <button onClick={() => setMode('login')} className="text-orange-500 font-semibold hover:text-orange-600">
                  ← Back to Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}

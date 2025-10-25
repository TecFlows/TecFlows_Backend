import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { LogIn, Zap, Mail, Lock, ArrowRight } from 'lucide-react';

interface LoginProps {
  onToggleSignup: () => void;
}

export default function Login({ onToggleSignup }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await signIn(email, password);

    if (error) {
      setError(error.message);
      showToast('error', 'Login Failed', error.message);
    } else {
      showToast('success', 'Welcome Back!', 'Successfully signed in to TecFlows');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-background via-card to-background relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-12 relative">
        <div className="text-center space-y-8 z-10">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
            <div className="relative shadow-2xl flex justify-center">
              <img src="/logo.svg" alt="TecFlows Logo" className="h-16 w-auto" />
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-xl text-muted-foreground max-w-md">
              Transform your workflow with AI-powered analytics and real-time insights
            </p>
          </div>
          {/* <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto text-sm">
            <div className="p-3 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50">
              <div className="text-primary font-semibold">99.9%</div>
              <div className="text-muted-foreground">Uptime</div>
            </div>
            <div className="p-3 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50">
              <div className="text-primary font-semibold">24/7</div>
              <div className="text-muted-foreground">Support</div>
            </div>
          </div> */}
        </div>
      </div>

      {/* Right side - Login form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-md">
          {/* Mobile branding */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex">
              <img src="/logo.svg" alt="TecFlows Logo" className="h-10 w-auto" />
            </div>
          </div>

          {/* Glass card */}
          <div className="backdrop-blur-xl bg-card/30 border border-border/50 rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-foreground mb-2">Welcome Back</h3>
              <p className="text-muted-foreground">Sign in to continue your journey</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-background/50 backdrop-blur-sm border border-border/50 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300"
                    placeholder="Enter your email"
                  />
                </div>

                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  </div>
                  <input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-background/50 backdrop-blur-sm border border-border/50 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300"
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-500/10 backdrop-blur-sm border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm animate-in slide-in-from-top-2 duration-300">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group relative w-full py-4 px-6 bg-gradient-to-r from-primary to-primary/80 rounded-xl font-semibold text-background transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <div className="relative flex items-center justify-center gap-2">
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin"></div>
                  ) : (
                    <LogIn className="h-5 w-5" />
                  )}
                  {loading ? 'Signing in...' : 'Sign In'}
                  {!loading && <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />}
                </div>
              </button>
            </form>

            {/* Demo Credentials */}
            {/* <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-xl">
              <div className="text-center">
                <p className="text-sm font-medium text-primary mb-2">Demo Credentials</p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p><span className="font-medium">Email:</span> demo@gmail.com</p>
                  <p><span className="font-medium">Password:</span> 12345678</p>
                </div>
              </div>
            </div> */}

            <div className="mt-8 text-center">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border/30"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-card/30 text-muted-foreground">New to TecFlows?</span>
                </div>
              </div>
              <button
                onClick={onToggleSignup}
                className="mt-4 text-primary font-semibold hover:text-primary/80 transition-colors duration-300 group"
              >
                Create your account
                <ArrowRight className="inline h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

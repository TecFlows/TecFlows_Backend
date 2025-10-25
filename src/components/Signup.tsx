import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { UserPlus, Zap, Mail, Lock, User, ArrowRight, Shield, Sparkles } from 'lucide-react';

interface SignupProps {
  onToggleLogin: () => void;
}

export default function Signup({ onToggleLogin }: SignupProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    const { error } = await signUp(email, password, fullName);

    if (error) {
      setError(error.message);
      showToast('error', 'Signup Failed', error.message);
    } else {
      showToast('success', 'Account Created!');
      setTimeout(() => onToggleLogin(), 1500);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-bl from-background via-card to-background relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse delay-300"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Right side - Features */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-12 relative">
        <div className="text-center space-y-8 z-10">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-xl animate-pulse"></div>
            <div className="relative shadow-2xl flex justify-center">
              <img src="/logo.svg" alt="TecFlows Logo" className="h-16 w-auto" />
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-xl text-muted-foreground max-w-md">
              Join thousands of teams already optimizing their workflows with AI
            </p>
          </div>
          {/* <div className="space-y-4 max-w-sm mx-auto">
            <div className="p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 text-left">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div className="font-semibold text-foreground">Enterprise Security</div>
              </div>
              <div className="text-sm text-muted-foreground">Bank-level encryption and compliance</div>
            </div>
            <div className="p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 text-left">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <div className="font-semibold text-foreground">AI-Powered Insights</div>
              </div>
              <div className="text-sm text-muted-foreground">Smart recommendations and automation</div>
            </div>
          </div> */}
        </div>
      </div>

      {/* Left side - Signup form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-md">
          {/* Mobile branding */}
          <div className="lg:hidden text-center mb-4">
            <div className="inline-flex">
              <img src="/logo.svg" alt="TecFlows Logo" className="h-10 w-auto" />
            </div>
          </div>

          {/* Glass card */}
          <div className="backdrop-blur-xl bg-card/30 border border-border/50 rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-foreground mb-2">Join TecFlows</h3>
              <p className="text-muted-foreground">Start your workflow transformation today</p>
            </div>

            <form onSubmit={handleSubmit} className="sm:space-y-5 space-y-3">
              <div className="space-y-4">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  </div>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-background/50 backdrop-blur-sm border border-border/50 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300"
                    placeholder="Enter your full name"
                  />
                </div>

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
                    placeholder="Create a strong password"
                  />
                  {/* <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <Shield className="h-3 w-3" />
                    <span>Minimum 6 characters required</span>
                  </div> */}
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
                    <UserPlus className="h-5 w-5" />
                  )}
                  {loading ? 'Creating account...' : 'Create Account'}
                  {!loading && <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />}
                </div>
              </button>
            </form>

            <div className="mt-8 text-center">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border/30"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-card/30 text-muted-foreground">Already have an account?</span>
                </div>
              </div>
              <button
                onClick={onToggleLogin}
                className="sm:mt-4 mt-2 text-primary font-semibold hover:text-primary/80 transition-colors duration-300 group"
              >
                Sign in here
                <ArrowRight className="inline h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

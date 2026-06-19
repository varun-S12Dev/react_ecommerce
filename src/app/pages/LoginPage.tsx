import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Logo } from '../components/Logo';
import { Mail, Lock, User, Phone } from 'lucide-react';
import { toast } from "sonner";
import { loginUser, getUserProfile, signUpUser } from '../../lib/queries/authService';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const hasSubmittedRef = useRef(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
  });

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  // 🚫 Prevent double submit (React StrictMode + fast clicks)
  if (loading || hasSubmittedRef.current) return;

  hasSubmittedRef.current = true;
  setLoading(true);

  try {
    if (isLogin) {
      const user = await loginUser(
        formData.email,
        formData.password
      );

      const profile = await getUserProfile(user.id);

      setUser({
        id: profile.id,
        email: profile.email,
        name: profile.full_name,
        phone: profile.phone,
        addresses: [],
      });

      toast.success(`Welcome back 👋 ${profile.full_name || ""}`);
    } else {
      const user = await signUpUser({
        fullName: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      });

      setUser({
        id: user.id,
        email: user.email || formData.email,
        name: formData.name,
        phone: formData.phone,
        addresses: [],
      });

      toast.success("Account created successfully 🎉");
    }

    navigate("/");
  } catch (error: any) {
    console.error("Auth error:", error);

    if (error?.status === 429) {
      toast.error("Too many requests. Please wait a few seconds.");
    } else {
      toast.error(error?.message || "Authentication failed");
    }
  } finally {
    setLoading(false);

    // 🔁 reset StrictMode protection after request completes
    setTimeout(() => {
      hasSubmittedRef.current = false;
    }, 500);
  }
};

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setUser({
  //     id: 'user123',
  //     email: formData.email,
  //     name: formData.name || 'Guest User',
  //     phone: formData.phone,
  //     addresses: [],
  //   });
  //   navigate('/');
  // };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#7C3AED] via-[#EC4899] to-[#F97316] flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="relative bg-white rounded-3xl p-8 md:p-12 max-w-md w-full">
        <div className="flex justify-center mb-8">
          <Logo size="md" />
        </div>

        <h2 className="text-3xl font-bold text-center mb-2">
          {isLogin ? 'Welcome Back!' : 'Create Account'}
        </h2>
        <p className="text-center text-gray-600 mb-8">
          {isLogin ? 'Sign in to continue shopping' : 'Join us and start your creative journey'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED] transition-colors"
                  placeholder="Enter your name"
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED] transition-colors"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-medium mb-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED] transition-colors"
                  placeholder="Enter your phone"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                value={formData.password}
                onChange={e => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED] transition-colors"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          {isLogin && (
            <div className="flex justify-end">
              <button type="button" className="text-sm text-[#7C3AED] hover:underline">
                Forgot Password?
              </button>
            </div>
          )}
{/* 
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white rounded-xl font-semibold hover:scale-[1.02] transition-transform"
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button> */}
          <button
  type="submit"
  disabled={loading}
  className="w-full py-4 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white rounded-xl font-semibold hover:scale-[1.02] transition-transform disabled:opacity-60 disabled:cursor-not-allowed"
>
  {loading
    ? "Please wait..."
    : isLogin
    ? "Sign In"
    : "Create Account"}
</button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-gray-600 hover:text-[#7C3AED] transition-colors"
          >
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <span className="font-semibold text-[#7C3AED]">
              {isLogin ? 'Sign Up' : 'Sign In'}
            </span>
          </button>
        </div>

        {/* <button
          onClick={() => navigate('/')}
          className="w-full mt-4 py-3 text-gray-600 hover:text-gray-900 font-medium transition-colors"
        >
          Continue as Guest
        </button> */}
      </div>
    </div>
  );
};

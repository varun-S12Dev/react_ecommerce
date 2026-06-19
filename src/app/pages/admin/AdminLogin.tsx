import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminLogin, registerAdmin } from '../../../lib/queries/admin';
import { Shield, Lock, UserPlus } from 'lucide-react';

export const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    setError('');

    try {
      await adminLogin(email);
      navigate('/admin');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterAdmin = async () => {
    setRegistering(true);
    setError('');

    try {
      await registerAdmin(email);
      setError('Admin registered! You can now login.');
    } catch (err: any) {
      setError(err.message || 'Admin registration failed');
    } finally {
      setRegistering(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <div className="w-full max-w-md p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">

        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center mb-4">
            <Shield className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold">Admin Portal</h1>
          <p className="text-gray-400 text-sm">Secure access only</p>
        </div>

        {/* Input */}
        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-3 rounded-xl bg-black/40 border border-gray-700 focus:outline-none focus:border-purple-500"
        />

        {/* Error */}
        {error && (
          <p className="text-red-400 text-sm mb-3">{error}</p>
        )}

        {/* Login Button */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 transition flex items-center justify-center gap-2 font-semibold"
        >
          <Lock className="w-4 h-4" />
          {loading ? 'Authenticating...' : 'Enter Admin Panel'}
        </button>

        {/* Divider */}
        <div className="my-4 text-center text-gray-500 text-sm">
          or
        </div>

        {/* Register Button (TEMP - REMOVE LATER) */}
        <button
          onClick={handleRegisterAdmin}
          disabled={registering}
          className="w-full py-3 rounded-xl bg-gray-800 hover:bg-gray-700 transition flex items-center justify-center gap-2 font-semibold"
        >
          <UserPlus className="w-4 h-4" />
          {registering ? 'Creating Admin...' : 'Register Admin (Temp)'}
        </button>

      </div>
    </div>
  );
};
import { useState } from 'react';

export default function Login({ onLogin, onNavigate }) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic: If email contains 'admin', log in as admin. Otherwise, patient.
    const role = email.includes('admin') ? 'admin' : 'patient';
    onLogin(role); // This triggers handleLoginSuccess in App.jsx
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: '#FCFAFF' }}>
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-10 border border-gray-100">
        <div className="text-center mb-8">
          <span className="text-4xl block mb-2">🦷</span>
          <h2 className="text-3xl font-bold" style={{ color: '#4C0064' }}>Welcome Back</h2>
          <p className="text-gray-500 mt-2">Enter your details to access your portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
              placeholder="name@clinic.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <input 
              type="password" 
              required
              className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit"
            className="w-full py-4 rounded-xl font-bold text-white shadow-md hover:opacity-90 transition-all"
            style={{ backgroundColor: '#4C0064' }}
          >
            Sign In
          </button>
        </form>

        <p className="text-center mt-8 text-sm text-gray-600">
          Don't have an account? 
          <button 
            onClick={() => onNavigate('landing')}
            className="ml-1 font-bold hover:underline" 
            style={{ color: '#4C0064' }}
          >
            Back to Home
          </button>
        </p>
      </div>
    </div>
  );
}
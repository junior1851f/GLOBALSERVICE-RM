
import React, { useState } from 'react';
import { User as UserIcon, Lock, AlertCircle, Globe } from 'lucide-react';
import { db } from '../services/db';
import { User } from '../types';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!username || !password) {
      setError('Preencha todos os campos');
      return;
    }

    if (password.length < 4 || password.length > 6) {
      setError('A senha deve ter entre 4 e 6 dígitos');
      return;
    }

    setLoading(true);
    
    setTimeout(() => {
      const users = db.getUsers();
      const user = users.find(u => u.name.toLowerCase() === username.toLowerCase() && u.password === password);
      
      if (user) {
        onLogin(user);
      } else {
        setError('Usuário ou senha incorretos');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#153e7e] via-[#1e3a8a] to-[#1e40af]">
      <div className="w-full max-w-md animate-in fade-in zoom-in duration-500">
        <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden border border-white/20">
          <div className="p-10 text-center pb-6">
            <div className="relative inline-block mb-6">
              <div className="logo-container text-4xl shadow-xl">
                <div className="logo-global">GLOBAL</div>
                <div className="logo-service">SERVICE</div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-md border border-slate-100">
                <Globe size={18} className="text-[#153e7e]" />
              </div>
            </div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight uppercase">Portal Administrativo</h1>
            <p className="mt-1 text-slate-400 text-sm font-bold uppercase tracking-widest">Acesse sua conta</p>
          </div>

          <div className="p-10 pt-4">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg flex items-center space-x-3 text-red-700 animate-in shake duration-300">
                  <AlertCircle size={20} className="flex-shrink-0" />
                  <p className="text-xs font-bold uppercase">{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block ml-1">Usuário</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-300 group-focus-within:text-[#153e7e] transition-colors">
                    <UserIcon size={20} />
                  </div>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="block w-full pl-12 pr-4 py-4 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-50 focus:border-[#153e7e] transition-all outline-none bg-slate-50 focus:bg-white text-slate-800 font-bold"
                    placeholder="Nome de usuário"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block ml-1">Senha (4-6 dígitos)</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-300 group-focus-within:text-[#153e7e] transition-colors">
                    <Lock size={20} />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-12 pr-4 py-4 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-50 focus:border-[#153e7e] transition-all outline-none bg-slate-50 focus:bg-white text-slate-800 font-bold"
                    placeholder="••••••"
                    maxLength={6}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-black py-5 px-6 rounded-2xl shadow-xl shadow-orange-200 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center space-x-2 text-lg uppercase tracking-wider"
              >
                {loading ? (
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <span>Entrar no Sistema</span>
                )}
              </button>
            </form>
          </div>
        </div>
        <p className="mt-8 text-center text-white/40 font-bold text-[10px] uppercase tracking-[0.3em]">
          Uso Exclusivo Globalservice
        </p>
      </div>
    </div>
  );
};

export default LoginPage;

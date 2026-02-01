
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Shield, ArrowRight, Zap, Target, Users, Globe } from 'lucide-react';

interface HomePageProps {
  user: User;
}

const LogoBig = () => (
  <div className="logo-container text-6xl shadow-2xl transform transition-transform group-hover:scale-105 group-hover:rotate-1">
    <div className="logo-global py-4 px-10">GLOBAL</div>
    <div className="logo-service py-4 px-10">SERVICE</div>
  </div>
);

const HomePage: React.FC<HomePageProps> = ({ user }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center w-full max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="flex justify-center mb-10">
          <div className="relative group">
            <div className="absolute -inset-4 bg-[#153e7e]/20 rounded-3xl blur-2xl opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <LogoBig />
          </div>
        </div>

        <p className="text-2xl text-slate-500 font-black mb-14 tracking-[0.3em] uppercase">
          TRANSFORMANDO DESAFIOS EM SOLUÇÕES
        </p>
        
        <div className="bg-white p-12 rounded-[3rem] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-100 max-w-2xl mx-auto relative overflow-hidden group mb-16">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 p-24 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
            <Globe size={300} className="text-[#153e7e]" />
          </div>
          
          <h2 className="text-3xl font-black text-slate-800 mb-4 uppercase tracking-tight">
            Olá, <span className="text-[#153e7e]">{user.name}</span>
          </h2>
          <p className="text-slate-500 text-lg mb-10 leading-relaxed font-medium">
            Sistema central de gestão operacional. 
            Selecione uma ação abaixo para gerenciar seu quadro de colaboradores.
          </p>
          
          <button
            onClick={() => navigate('/reassignment')}
            className="group inline-flex items-center space-x-4 bg-[#f97316] text-white font-black py-6 px-14 rounded-2xl shadow-2xl shadow-orange-200 hover:bg-[#ea580c] hover:scale-[1.03] active:scale-95 transition-all text-xl uppercase tracking-widest"
          >
            <span>Iniciar Remanejamento</span>
            <ArrowRight size={26} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
            <div className="w-14 h-14 bg-blue-50 text-[#153e7e] rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <Zap size={28} />
            </div>
            <h3 className="font-black text-slate-800 mb-3 text-sm uppercase tracking-wider">Integração</h3>
            <p className="text-slate-500 leading-relaxed text-sm font-medium">Sincronização imediata com os grupos de WhatsApp da GlobalService.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
            <div className="w-14 h-14 bg-orange-50 text-[#f97316] rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <Target size={28} />
            </div>
            <h3 className="font-black text-slate-800 mb-3 text-sm uppercase tracking-wider">Controle</h3>
            <p className="text-slate-500 leading-relaxed text-sm font-medium">Gestão precisa de rotas e turnos para máxima eficiência operacional.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
            <div className="w-14 h-14 bg-slate-50 text-slate-600 rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <Users size={28} />
            </div>
            <h3 className="font-black text-slate-800 mb-3 text-sm uppercase tracking-wider">Registros</h3>
            <p className="text-slate-500 leading-relaxed text-sm font-medium">Auditoria completa de todas as mudanças efetuadas por usuários.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;


import React, { useState } from 'react';
import { Send, User as UserIcon, MapPin, Clock, Calendar, CheckCircle2, Info } from 'lucide-react';
import { User, Reassignment } from '../types';
import { db } from '../services/db';

interface ReassignmentPageProps {
  user: User;
}

const ReassignmentPage: React.FC<ReassignmentPageProps> = ({ user }) => {
  const [formData, setFormData] = useState<Omit<Reassignment, 'id' | 'createdAt' | 'requester'>>({
    drt: '',
    employeeName: '',
    currentRoute: 'B',
    currentShift: 'Diurno',
    currentPost: '',
    newRoute: 'B',
    newShift: 'Diurno',
    newPost: '',
    startTime: '',
    endTime: '',
    workSchedule: '12x36',
    startDate: '',
    dayOffDate: '',
    workBreak: 'Não'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const isComplete = Object.values(formData).every(val => String(val).trim() !== '');
    if (!isComplete) {
      alert('Atenção: Todos os campos do formulário são obrigatórios.');
      return;
    }

    setIsSubmitting(true);

    const reassignment = db.addReassignment({
      ...formData,
      requester: user.name
    });

    const settings = db.getSettings();
    const whatsappMsg = formatWhatsAppMessage(reassignment, user.name);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${settings.whatsappNumber.replace(/\D/g, '')}&text=${encodeURIComponent(whatsappMsg)}`;

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setShowSuccess(true);
      setIsSubmitting(false);
      
      setFormData({
        drt: '', employeeName: '', currentRoute: 'B', currentShift: 'Diurno', currentPost: '',
        newRoute: 'B', newShift: 'Diurno', newPost: '', startTime: '', endTime: '',
        workSchedule: '12x36', startDate: '', dayOffDate: '', workBreak: 'Não'
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => setShowSuccess(false), 8000);
    }, 1200);
  };

  const formatWhatsAppMessage = (data: Reassignment, requesterName: string) => {
    const now = new Date().toLocaleString('pt-BR');
    return `🔄 *REMANEJAMENTO DE FUNCIONÁRIO*
👤 *Solicitante:* ${requesterName}
📅 *Data/Hora:* ${now}

👨‍💼 *DADOS DO FUNCIONÁRIO*
• DRT: ${data.drt}
• Nome: ${data.employeeName}

📍 *DESIGNAÇÃO ATUAL*
• Rota: ${data.currentRoute}
• Turno: ${data.currentShift}
• Posto: ${data.currentPost}

🔄 *NOVA DESIGNAÇÃO*
• Rota: ${data.newRoute}
• Turno: ${data.newShift}
• Posto: ${data.newPost}

⏰ *HORÁRIO E ESCALA*
• Início: ${data.startTime}
• Término: ${data.endTime}
• Escala: ${data.workSchedule}
• Data Início: ${data.startDate}
• Data Folga: ${data.dayOffDate}
• Intrajornada: ${data.workBreak}

---
*Globalservice - Sistema de Gestão*`;
  };

  const SectionHeader = ({ icon: Icon, title, colorClass }: { icon: any, title: string, colorClass: string }) => (
    <div className={`flex items-center space-x-3 p-5 rounded-t-[1.5rem] border-b ${colorClass} text-white shadow-lg`}>
      <div className="p-2 bg-white/20 rounded-lg">
        <Icon size={20} />
      </div>
      <h3 className="font-black uppercase tracking-widest text-xs">{title}</h3>
    </div>
  );

  const inputClasses = "w-full px-5 py-4 rounded-xl border-2 border-slate-100 focus:ring-4 focus:ring-blue-50 focus:border-[#153e7e] outline-none transition-all bg-slate-50 focus:bg-white text-slate-800 font-bold text-sm";
  const labelClasses = "text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2 mb-2 block";

  return (
    <div className="reassignment-bg min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-black text-slate-900 mb-2 uppercase tracking-tight">Novo Registro</h1>
          <p className="text-slate-500 text-lg font-medium">Fluxo de alteração operacional GlobalService.</p>
        </div>

        {showSuccess && (
          <div className="mb-10 bg-emerald-50 border-2 border-emerald-100 p-6 rounded-[2rem] flex items-center space-x-5 animate-in fade-in slide-in-from-top-6 duration-500 shadow-xl">
            <div className="flex-shrink-0 w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <CheckCircle2 size={28} />
            </div>
            <div>
              <h4 className="font-black text-emerald-900 text-lg uppercase">Sucesso Total!</h4>
              <p className="text-emerald-700 font-medium">Remanejamento arquivado e WhatsApp disparado.</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-12 pb-24">
          {/* Seção 1: Dados do Funcionário - AGORA AZUL GLOBAL */}
          <div className="bg-white rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden transform transition-all hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)]">
            <SectionHeader icon={UserIcon} title="Dados do Funcionário" colorClass="bg-[#153e7e]" />
            <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-1">
                <label className={labelClasses}>DRT Registro</label>
                <input
                  required name="drt" value={formData.drt} onChange={handleChange}
                  placeholder="Número DRT" className={inputClasses}
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Nome Completo</label>
                <input
                  required name="employeeName" value={formData.employeeName} onChange={handleChange}
                  placeholder="Nome do colaborador" className={inputClasses}
                />
              </div>
            </div>
          </div>

          {/* Seção 2: Designação Atual */}
          <div className="bg-white rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden transform transition-all hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)]">
            <SectionHeader icon={MapPin} title="Designação Atual" colorClass="bg-rose-500" />
            <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="space-y-1">
                <label className={labelClasses}>Rota</label>
                <select name="currentRoute" value={formData.currentRoute} onChange={handleChange} className={inputClasses}>
                  <option value="B">Rota B</option>
                  <option value="D">Rota D</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Turno</label>
                <select name="currentShift" value={formData.currentShift} onChange={handleChange} className={inputClasses}>
                  <option value="Diurno">Diurno</option>
                  <option value="Noturno">Noturno</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Posto Atual</label>
                <input
                  required name="currentPost" value={formData.currentPost} onChange={handleChange}
                  placeholder="Local de origem" className={inputClasses}
                />
              </div>
            </div>
          </div>

          {/* Seção 3: Nova Designação */}
          <div className="bg-white rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden transform transition-all hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)]">
            <SectionHeader icon={MapPin} title="Nova Designação" colorClass="bg-emerald-500" />
            <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="space-y-1">
                <label className={labelClasses}>Nova Rota</label>
                <select name="newRoute" value={formData.newRoute} onChange={handleChange} className={inputClasses}>
                  <option value="B">Rota B</option>
                  <option value="D">Rota D</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Novo Turno</label>
                <select name="newShift" value={formData.newShift} onChange={handleChange} className={inputClasses}>
                  <option value="Diurno">Diurno</option>
                  <option value="Noturno">Noturno</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Novo Posto</label>
                <input
                  required name="newPost" value={formData.newPost} onChange={handleChange}
                  placeholder="Local de destino" className={inputClasses}
                />
              </div>
            </div>
          </div>

          {/* Seção 4: Horário e Escala */}
          <div className="bg-white rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden transform transition-all hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)]">
            <SectionHeader icon={Clock} title="Horário e Escala" colorClass="bg-[#153e7e]" />
            <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="space-y-1">
                <label className={labelClasses}>Início</label>
                <input required type="time" name="startTime" value={formData.startTime} onChange={handleChange} className={inputClasses} />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Término</label>
                <input required type="time" name="endTime" value={formData.endTime} onChange={handleChange} className={inputClasses} />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Escala</label>
                <select name="workSchedule" value={formData.workSchedule} onChange={handleChange} className={inputClasses}>
                  <option value="12x36">12x36</option>
                  <option value="5x2">5x2</option>
                  <option value="6x1">6x1</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Data Início</label>
                <input required type="date" name="startDate" value={formData.startDate} onChange={handleChange} className={inputClasses} />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Data Folga</label>
                <input required type="date" name="dayOffDate" value={formData.dayOffDate} onChange={handleChange} className={inputClasses} />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Intrajornada?</label>
                <select name="workBreak" value={formData.workBreak} onChange={handleChange} className={inputClasses}>
                  <option value="Sim">Sim</option>
                  <option value="Não">Não</option>
                </select>
              </div>
            </div>
          </div>

          <div className="sticky bottom-8 z-10 px-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-black py-7 px-8 rounded-[2rem] shadow-[0_20px_40px_rgba(249,115,22,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70 flex items-center justify-center space-x-4 text-xl uppercase tracking-[0.2em] border-t border-white/20"
            >
              {isSubmitting ? (
                 <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send size={28} />
                  <span>Submeter ao WhatsApp</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReassignmentPage;

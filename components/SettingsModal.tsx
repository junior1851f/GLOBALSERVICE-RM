
import React, { useState, useEffect } from 'react';
import { X, Phone, Users, Plus, Trash2, Key, AlertTriangle, CheckCircle } from 'lucide-react';
import { db } from '../services/db';
import { User, Settings } from '../types';

interface SettingsModalProps {
  onClose: () => void;
  onLogout: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ onClose, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'whatsapp' | 'users'>('whatsapp');
  const [settings, setSettings] = useState<Settings>(db.getSettings());
  const [users, setUsers] = useState<User[]>(db.getUsers());
  
  // WhatsApp settings state
  const [newPhone, setNewPhone] = useState(settings.whatsappNumber);
  const [masterPass, setMasterPass] = useState('');
  const [whatsappMsg, setWhatsappMsg] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  // User management state
  const [newUser, setNewUser] = useState({ name: '', password: '' });
  const [userMsg, setUserMsg] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleUpdatePhone = () => {
    if (masterPass !== 'admin123') { // Simple master password for demo purposes
      setWhatsappMsg({ type: 'error', text: 'Senha mestra incorreta' });
      return;
    }
    db.updateSettings({ whatsappNumber: newPhone });
    setSettings(db.getSettings());
    setWhatsappMsg({ type: 'success', text: 'Número atualizado com sucesso' });
    setMasterPass('');
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.name || !newUser.password) {
      setUserMsg({ type: 'error', text: 'Preencha todos os campos' });
      return;
    }
    if (newUser.password.length < 4 || newUser.password.length > 6) {
      setUserMsg({ type: 'error', text: 'Senha deve ter 4-6 dígitos' });
      return;
    }
    
    db.addUser({ name: newUser.name, password: newUser.password });
    setUsers(db.getUsers());
    setNewUser({ name: '', password: '' });
    setUserMsg({ type: 'success', text: 'Usuário adicionado' });
  };

  const handleDeleteUser = (id: string, name: string) => {
    if (name === 'Lucio') {
      alert('O usuário mestre "Lucio" não pode ser removido.');
      return;
    }
    if (confirm(`Tem certeza que deseja remover o usuário ${name}?`)) {
      db.deleteUser(id);
      setUsers(db.getUsers());
      setUserMsg({ type: 'success', text: 'Usuário removido' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-md">
      <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col md:flex-row h-[600px] animate-in zoom-in-95 duration-200">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 bg-slate-50 border-r border-gray-100 p-6 flex flex-col">
          <h2 className="text-xl font-black text-gray-800 mb-8 px-2">Configurações</h2>
          
          <nav className="space-y-2 flex-grow">
            <button
              onClick={() => setActiveTab('whatsapp')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === 'whatsapp' ? 'bg-purple-600 text-white shadow-lg shadow-purple-200' : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              <Phone size={20} />
              <span className="font-semibold">WhatsApp</span>
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === 'users' ? 'bg-purple-600 text-white shadow-lg shadow-purple-200' : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              <Users size={20} />
              <span className="font-semibold">Usuários</span>
            </button>
          </nav>
          
          <button
            onClick={onClose}
            className="mt-4 w-full px-4 py-3 text-gray-500 font-bold hover:bg-gray-100 rounded-xl transition-colors"
          >
            Fechar
          </button>
        </div>

        {/* Content */}
        <div className="flex-grow p-8 overflow-y-auto bg-white">
          <div className="flex justify-between items-start mb-8">
            <h3 className="text-2xl font-bold text-gray-900">
              {activeTab === 'whatsapp' ? 'Gerenciamento WhatsApp' : 'Controle de Usuários'}
            </h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
          </div>

          {activeTab === 'whatsapp' ? (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100">
                <p className="text-purple-800 text-sm font-medium leading-relaxed">
                  Defina o número que receberá as solicitações de remanejamento. O formato deve incluir código do país e DDD (Ex: +5592999999999).
                </p>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Número Atual</label>
                  <div className="bg-gray-100 p-4 rounded-xl text-gray-600 font-mono text-lg">
                    {settings.whatsappNumber}
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Novo Número</label>
                    <input
                      type="text"
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-500 outline-none"
                      placeholder="+5592..."
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                      <Key size={14} className="text-orange-500" /> Senha Mestra
                    </label>
                    <input
                      type="password"
                      value={masterPass}
                      onChange={(e) => setMasterPass(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-500 outline-none"
                      placeholder="Necessário para alterar"
                    />
                    <p className="text-[10px] text-gray-400">Dica: admin123</p>
                  </div>

                  {whatsappMsg && (
                    <div className={`p-4 rounded-xl flex items-center space-x-2 text-sm font-bold ${whatsappMsg.type === 'success' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                      {whatsappMsg.type === 'success' ? <CheckCircle size={18} /> : <AlertTriangle size={18} />}
                      <span>{whatsappMsg.text}</span>
                    </div>
                  )}

                  <button
                    onClick={handleUpdatePhone}
                    className="w-full gradient-orange text-white font-bold py-4 rounded-xl shadow-lg hover:scale-[1.01] active:scale-95 transition-all"
                  >
                    Alterar Número
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8 animate-in fade-in duration-300">
              <form onSubmit={handleAddUser} className="bg-slate-50 p-6 rounded-2xl border border-gray-200 space-y-4">
                <h4 className="font-bold text-gray-800 flex items-center gap-2">
                  <Plus size={18} className="text-purple-600" /> Adicionar Usuário
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    placeholder="Nome"
                    value={newUser.name}
                    onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
                    className="px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 outline-none"
                  />
                  <input
                    type="password"
                    placeholder="Senha (4-6 dígitos)"
                    maxLength={6}
                    value={newUser.password}
                    onChange={(e) => setNewUser(prev => ({ ...prev, password: e.target.value }))}
                    className="px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 outline-none"
                  />
                </div>
                {userMsg && (
                  <p className={`text-xs font-bold ${userMsg.type === 'success' ? 'text-emerald-600' : 'text-red-600'}`}>
                    {userMsg.text}
                  </p>
                )}
                <button
                  type="submit"
                  className="bg-purple-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Cadastrar
                </button>
              </form>

              <div className="space-y-4">
                <h4 className="font-bold text-gray-800">Usuários Cadastrados</h4>
                <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        <th className="px-4 py-3 font-bold text-gray-500 uppercase tracking-wider text-[10px]">Nome</th>
                        <th className="px-4 py-3 font-bold text-gray-500 uppercase tracking-wider text-[10px]">Ação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {users.map(u => (
                        <tr key={u.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="font-bold text-gray-800">{u.name}</div>
                            <div className="text-[10px] text-gray-400">ID: {u.id.substring(0, 8)}</div>
                          </td>
                          <td className="px-4 py-3">
                            {u.name !== 'Lucio' && (
                              <button
                                onClick={() => handleDeleteUser(u.id, u.name)}
                                className="text-red-400 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition-colors"
                              >
                                <Trash2 size={18} />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;

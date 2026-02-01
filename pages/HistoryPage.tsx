
import React, { useState, useEffect } from 'react';
import { Search, Calendar, MapPin, User as UserIcon, Clock, Filter, ChevronRight, Eye } from 'lucide-react';
import { db } from '../services/db';
import { Reassignment } from '../types';

const HistoryPage: React.FC = () => {
  const [items, setItems] = useState<Reassignment[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<Reassignment | null>(null);

  useEffect(() => {
    setItems(db.getReassignments());
  }, []);

  const filteredItems = items.filter(item => 
    item.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.drt.includes(searchTerm) ||
    item.requester.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900">Histórico</h1>
          <p className="text-gray-500">Consulte todos os remanejamentos efetuados.</p>
        </div>
        
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search size={20} />
          </div>
          <input
            type="text"
            placeholder="Buscar por nome, DRT ou solicitante..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full md:w-80 pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none transition-all shadow-sm"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Data</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Funcionário</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">De / Para</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Solicitante</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                    Nenhum registro encontrado.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-purple-50/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">{new Date(item.createdAt).toLocaleDateString('pt-BR')}</div>
                      <div className="text-xs text-gray-400">{new Date(item.createdAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center font-bold text-sm mr-3">
                          {item.employeeName.charAt(0)}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-900">{item.employeeName}</div>
                          <div className="text-xs text-gray-400">DRT: {item.drt}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs space-y-1">
                        <div className="flex items-center text-red-500 font-medium">
                          <span className="w-4 h-4 mr-1">○</span> {item.currentPost} ({item.currentRoute})
                        </div>
                        <div className="flex items-center text-emerald-600 font-bold">
                          <span className="w-4 h-4 mr-1">●</span> {item.newPost} ({item.newRoute})
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700 border border-purple-200">
                        {item.requester}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => setSelectedItem(item)}
                        className="p-2 text-gray-400 hover:text-purple-600 hover:bg-white rounded-lg transition-all shadow-sm border border-transparent hover:border-gray-200"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="gradient-primary p-6 text-white flex justify-between items-center">
              <h2 className="text-xl font-bold">Detalhes do Remanejamento</h2>
              <button onClick={() => setSelectedItem(null)} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                <ChevronRight className="rotate-90" />
              </button>
            </div>
            
            <div className="p-8 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase mb-2">Funcionário</h3>
                    <p className="text-gray-900 font-bold text-lg">{selectedItem.employeeName}</p>
                    <p className="text-sm text-gray-500">DRT: {selectedItem.drt}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase mb-2">Origem</h3>
                    <p className="text-gray-700"><span className="font-semibold">Rota:</span> {selectedItem.currentRoute}</p>
                    <p className="text-gray-700"><span className="font-semibold">Turno:</span> {selectedItem.currentShift}</p>
                    <p className="text-gray-700"><span className="font-semibold">Posto:</span> {selectedItem.currentPost}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase mb-2">Destino</h3>
                    <p className="text-gray-900 font-bold"><span className="font-semibold">Rota:</span> {selectedItem.newRoute}</p>
                    <p className="text-gray-900 font-bold"><span className="font-semibold">Turno:</span> {selectedItem.newShift}</p>
                    <p className="text-gray-900 font-bold"><span className="font-semibold">Posto:</span> {selectedItem.newPost}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase mb-2">Escala e Datas</h3>
                    <p className="text-gray-700"><span className="font-semibold">Horário:</span> {selectedItem.startTime} às {selectedItem.endTime}</p>
                    <p className="text-gray-700"><span className="font-semibold">Escala:</span> {selectedItem.workSchedule}</p>
                    <p className="text-gray-700"><span className="font-semibold">Início:</span> {new Date(selectedItem.startDate).toLocaleDateString('pt-BR')}</p>
                    <p className="text-gray-700"><span className="font-semibold">Folga:</span> {new Date(selectedItem.dayOffDate).toLocaleDateString('pt-BR')}</p>
                    <p className="text-gray-700"><span className="font-semibold">Intrajornada:</span> {selectedItem.workBreak}</p>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-400">Solicitado por</p>
                    <p className="font-bold text-purple-700">{selectedItem.requester}</p>
                    <p className="text-xs text-gray-400 mt-1">{new Date(selectedItem.createdAt).toLocaleString('pt-BR')}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-gray-50 flex justify-end">
              <button 
                onClick={() => setSelectedItem(null)}
                className="px-6 py-2 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-100 transition-colors shadow-sm"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryPage;


import React, { useState, useEffect } from 'react';

interface DeviceManagerProps {
    onComplete: (success: boolean) => void;
    userLevel: number;
}

const DeviceManagerSimulator: React.FC<DeviceManagerProps> = ({ onComplete, userLevel }) => {
  const [view, setView] = useState<'DESKTOP' | 'TOOL'>('DESKTOP');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Tool State
  const [devices, setDevices] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [mission, setMission] = useState('');

  useEffect(() => {
      // Initialize Scenario
      if (userLevel === 1) {
          setMission("Falla Wi-Fi. Encuentra el triángulo amarillo y actualiza.");
          setDevices([
            { id: 1, name: 'NVIDIA GeForce RTX 3060', type: 'Display', status: 'ok', category: 'Adaptadores de pantalla' },
            { id: 3, name: 'Intel(R) Wi-Fi 6 AX200 160MHz', type: 'Network', status: 'warning', category: 'Adaptadores de red' },
          ]);
      } else if (userLevel === 2) {
          setMission("Sin Audio. Dispositivo desconocido. Escanea y repara.");
          setDevices([ { id: 1, name: 'NVIDIA GeForce RTX 3060', type: 'Display', status: 'ok', category: 'Adaptadores de pantalla' } ]); 
      } else {
          setMission("Pantalla Azul. El driver de video nuevo falla. Haz Rollback.");
          setDevices([ { id: 1, name: 'NVIDIA GeForce RTX 3060', type: 'Display', status: 'warning', canRollback: true, category: 'Adaptadores de pantalla' } ]);
      }
  }, [userLevel]);

  // --- DESKTOP LOGIC ---
  const handleSearchSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const term = searchTerm.toLowerCase();
      if (term.includes('dev') || term.includes('admin') || term.includes('dispositivos') || term.includes('device')) {
          setView('TOOL');
      } else {
          alert("No se encontró esa aplicación. Prueba 'Administrador de dispositivos' o 'devmgmt.msc'.");
      }
  };

  const checkVictory = (currentDevs: any[]) => {
      let won = false;
      if (userLevel === 1) {
          if (currentDevs.find(d => d.id === 3)?.status === 'ok') won = true;
      } else if (userLevel === 2) {
          if (currentDevs.find(d => d.id === 2)?.status === 'ok') won = true;
      }
      if (won) {
          setTimeout(() => { alert("✅ ¡SOLUCIONADO!"); onComplete(true); }, 500);
      }
  };

  const handleAction = (action: string) => {
      setDevices(prev => {
          const newDevs = prev.map(d => {
              if (d.id !== selectedId) return d;
              if (action === 'update') return { ...d, status: 'ok' };
              if (action === 'rollback') {
                  if (userLevel === 3) { setTimeout(() => { alert("✅ Rollback exitoso. Sistema estable."); onComplete(true); }, 500); }
                  return { ...d, status: 'ok' };
              }
              return d;
          });
          checkVictory(newDevs);
          return newDevs;
      });

      if (action === 'scan' && userLevel === 2) {
          if (!devices.some(d => d.id === 2)) {
              setDevices(prev => [...prev, { id: 2, name: 'Dispositivo Desconocido', type: 'Other', status: 'missing', category: 'Otros dispositivos' }]);
          }
      }
  };

  if (view === 'DESKTOP') {
      return (
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000')] bg-cover relative font-sans border-4 border-gray-600 rounded overflow-hidden">
            <div className="absolute top-10 left-10 bg-black/60 text-white p-4 rounded max-w-sm backdrop-blur border border-white/10">
                <h3 className="font-bold text-neon-cyan mb-2">Misión: Reparar Driver</h3>
                <p>Usa la <span className="font-bold">Lupa</span> en la barra de tareas para buscar "Administrador de Dispositivos".</p>
            </div>

            <div className="absolute bottom-0 w-full h-12 bg-[#1a1a1a]/95 flex items-center px-2 space-x-2 border-t border-gray-700">
                <div className="h-8 w-8 bg-blue-600 flex items-center justify-center rounded-sm hover:bg-blue-500 cursor-pointer">
                    <div className="w-4 h-4 bg-white grid grid-cols-2 gap-px"><div className="bg-blue-600"></div></div>
                </div>
                
                {/* Search Bar */}
                <form onSubmit={handleSearchSubmit} className="flex-1 max-w-xs relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-400">🔍</span>
                    </div>
                    <input 
                        type="text" 
                        placeholder="Escribe aquí para buscar" 
                        className="w-full h-9 pl-10 pr-2 bg-[#333] text-white border-b-2 border-transparent focus:border-blue-500 outline-none transition-colors"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        autoFocus
                    />
                </form>
            </div>
        </div>
      );
  }

  // TOOL RENDER (DARK MODE)
  const categories = Array.from(new Set(devices.map(d => d.category)));

  return (
    <div className="w-full h-full bg-[#1e1e1e] flex flex-col font-sans text-sm relative border border-gray-600 rounded-lg shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center bg-[#2d2d2d] border-b border-gray-600 p-2">
            <span className="text-gray-200 pl-2 font-bold text-xs flex items-center gap-2">
                🖥️ Administrador de dispositivos
            </span>
            <button onClick={() => setView('DESKTOP')} className="text-gray-400 hover:text-white px-2">✕</button>
        </div>
        
        {/* Toolbar */}
        <div className="bg-[#333] border-b border-gray-600 p-1 flex space-x-1">
            <button onClick={() => handleAction('scan')} className="border border-transparent hover:bg-white/10 p-1 rounded text-gray-200" title="Buscar cambios de hardware">
                🖥️🔎 <span className="text-xs ml-1">Buscar cambios</span>
            </button>
        </div>

        {/* Tree View */}
        <div className="flex-1 p-2 bg-[#1e1e1e] overflow-y-auto select-none">
            <div className="flex items-center text-gray-200 mb-1">
                <span className="text-xs mr-1">⌄</span> 🖥️ DESKTOP-PC
            </div>
            
            {categories.map(cat => (
                <div key={cat} className="ml-4">
                    <div className="flex items-center text-gray-300 text-xs mb-1">
                        <span className="mr-1">⌄</span> 📁 {cat}
                    </div>
                    {devices.filter(d => d.category === cat).map(d => (
                        <div 
                            key={d.id} 
                            onClick={() => setSelectedId(d.id)}
                            className={`ml-6 flex items-center cursor-pointer px-1 border border-transparent
                                ${selectedId === d.id ? 'bg-[#004275] border-[#0078d7]' : 'hover:bg-white/5'}
                            `}
                        >
                            <span className="mr-2 text-base">
                                {d.status === 'ok' ? '🖧' : d.status === 'warning' ? '⚠️' : '❓'}
                            </span>
                            <span className="text-white text-xs py-1">{d.name}</span>
                        </div>
                    ))}
                </div>
            ))}
        </div>

        {/* Info/Action Panel */}
        <div className="h-auto border-t border-gray-600 bg-[#252526] p-3">
            <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-gray-300 text-xs">Propiedades: {devices.find(d => d.id === selectedId)?.name || 'Seleccione un item'}</h4>
            </div>
            
            <div className="flex gap-2">
                <button 
                    disabled={!selectedId}
                    onClick={() => handleAction('update')} 
                    className="flex-1 bg-[#333] border border-gray-600 text-gray-200 px-3 py-1 text-xs hover:bg-[#444] disabled:opacity-50"
                >
                    Actualizar Driver
                </button>
                <button 
                    disabled={!selectedId}
                    onClick={() => handleAction('rollback')} 
                    className="flex-1 bg-[#333] border border-gray-600 text-gray-200 px-3 py-1 text-xs hover:bg-[#444] disabled:opacity-50"
                >
                    Revertir
                </button>
                <button 
                    disabled={!selectedId}
                    onClick={() => { const newD = devices.filter(x => x.id !== selectedId); setDevices(newD); checkVictory(newD); }} 
                    className="flex-1 bg-[#333] border border-gray-600 text-gray-200 px-3 py-1 text-xs hover:bg-[#444] disabled:opacity-50"
                >
                    Desinstalar
                </button>
            </div>
            <div className="mt-2 text-xs text-yellow-500 font-mono">
                > SYSTEM_LOG: {mission}
            </div>
        </div>
    </div>
  );
};

export default DeviceManagerSimulator;

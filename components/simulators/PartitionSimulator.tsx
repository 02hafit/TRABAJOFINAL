
import React, { useState, useEffect } from 'react';
import { Partition } from '../../types';

const DISK_SIZE_GB = 1000;

interface PartitionSimProps {
    onComplete: (success: boolean) => void;
}

const PartitionSimulator: React.FC<PartitionSimProps> = ({ onComplete }) => {
  // VIEW STATE: 'DESKTOP' | 'TOOL'
  const [view, setView] = useState<'DESKTOP' | 'TOOL'>('DESKTOP');
  const [showStartMenu, setShowStartMenu] = useState(false);
  const [showContextMenu, setShowContextMenu] = useState(false);
  
  // Tool State
  const [partitions, setPartitions] = useState<Partition[]>([{ id: '1', label: 'Unallocated', sizeGB: DISK_SIZE_GB, type: 'Unallocated' }]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [simLevel, setSimLevel] = useState(1);
  const [mission, setMission] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newPartSize, setNewPartSize] = useState(100);
  const [newPartType, setNewPartType] = useState<'NTFS'|'exFAT'>('NTFS');

  useEffect(() => {
    switch (simLevel) {
        case 1: setMission("Nivel 1: Crea un volumen NTFS simple."); break;
        case 2: setMission("Nivel 2: Crea partición de SISTEMA (200GB, NTFS)."); break;
        case 3: setMission("Nivel 3: NTFS (500GB) + Resto exFAT."); break;
        default: setMission(`Nivel ${simLevel}: Experto.`); break;
    }
  }, [simLevel]);

  // --- DESKTOP INTERACTION ---
  const handleStartRightClick = (e: React.MouseEvent) => {
      e.preventDefault();
      setShowContextMenu(true);
  };

  const handleLaunchTool = () => {
      setShowContextMenu(false);
      setView('TOOL');
  };

  // --- TOOL LOGIC ---
  const checkMission = (currentParts: Partition[]) => {
      let success = false;
      if (simLevel === 1) {
          if (currentParts.some(p => p.type === 'NTFS')) success = true;
      } else if (simLevel === 2) {
          if (currentParts.find(p => p.type === 'NTFS' && p.sizeGB === 200)) success = true;
      } else if (simLevel === 3) {
           const ntfs = currentParts.find(p => p.type === 'NTFS');
           const exfat = currentParts.find(p => p.type === 'exFAT');
           const unalloc = currentParts.find(p => p.type === 'Unallocated');
           if (ntfs && ntfs.sizeGB === 500 && exfat && (!unalloc || unalloc.sizeGB < 5)) success = true;
      }

      if (success) {
           setTimeout(() => {
               alert(`🎉 Nivel ${simLevel} COMPLETADO.`);
               setSimLevel(l => l + 1);
               // Reset for next level
               if(simLevel < 3) setPartitions([{ id: '1', label: 'Unallocated', sizeGB: DISK_SIZE_GB, type: 'Unallocated' }]);
               onComplete(true);
           }, 500);
      }
  };

  const handleCreateSubmit = () => {
      const selectedPart = partitions.find(p => p.id === selectedId);
      if (!selectedPart) return;
      
      const newPart: Partition = {
          id: Math.random().toString(),
          label: newPartType === 'NTFS' ? 'Nuevo Vol' : 'Datos',
          sizeGB: newPartSize,
          type: newPartType
      };
      
      const newArray = [...partitions];
      const idx = newArray.findIndex(p => p.id === selectedId);
      const remaining = selectedPart.sizeGB - newPartSize;
      
      const replacements = [newPart];
      if (remaining > 0) replacements.push({ id: Math.random().toString(), label: 'Unallocated', sizeGB: remaining, type: 'Unallocated' });
      
      newArray.splice(idx, 1, ...replacements);
      setPartitions(newArray);
      setShowCreateForm(false);
      checkMission(newArray);
  };

  const handleDelete = () => {
      if (!selectedId) return;
      setPartitions(prev => prev.map(p => p.id === selectedId ? { ...p, type: 'Unallocated', label: 'Unallocated' } : p));
  };

  if (view === 'DESKTOP') {
      return (
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1000')] bg-cover relative font-sans overflow-hidden border-4 border-gray-600 rounded" onClick={() => setShowContextMenu(false)}>
              
              {/* Mission Hint */}
              <div className="absolute top-4 right-4 bg-black/70 text-white p-4 rounded max-w-sm backdrop-blur">
                  <h3 className="font-bold text-yellow-400">Objetivo: Abrir Admin. de Discos</h3>
                  <p>1. Haz <span className="font-bold text-neon-cyan">CLIC DERECHO</span> en el botón de Inicio (Windows).</p>
                  <p>2. Selecciona "Administración de discos".</p>
              </div>

              {/* Taskbar */}
              <div className="absolute bottom-0 w-full h-12 bg-[#1a1a1a]/95 backdrop-blur flex items-center px-2 z-20 border-t border-gray-700">
                  <button 
                    className="h-10 w-10 bg-blue-600 hover:bg-blue-500 flex items-center justify-center rounded-sm mr-2 transition-colors shadow-[0_0_10px_rgba(37,99,235,0.5)]"
                    onContextMenu={handleStartRightClick}
                    onClick={() => setShowStartMenu(!showStartMenu)}
                  >
                      <div className="grid grid-cols-2 gap-0.5">
                          <div className="w-1.5 h-1.5 bg-white"></div><div className="w-1.5 h-1.5 bg-white"></div>
                          <div className="w-1.5 h-1.5 bg-white"></div><div className="w-1.5 h-1.5 bg-white"></div>
                      </div>
                  </button>
                  <div className="flex-1"></div>
                  <div className="text-white text-xs mr-4 font-mono">{new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
              </div>

              {/* Context Menu */}
              {showContextMenu && (
                  <div 
                    className="absolute bg-[#2d2d2d] text-gray-200 w-64 shadow-2xl border border-gray-600 rounded-lg py-1 z-30 text-sm animate-fade-in-up"
                    style={{ bottom: '50px', left: '10px' }}
                  >
                      <div className="px-4 py-2 hover:bg-white/10 cursor-pointer">Aplicaciones y características</div>
                      <div className="px-4 py-2 hover:bg-white/10 cursor-pointer">Opciones de energía</div>
                      <div className="px-4 py-2 hover:bg-white/10 cursor-pointer">Visor de eventos</div>
                      <div className="px-4 py-2 hover:bg-white/10 cursor-pointer">Sistema</div>
                      <div className="px-4 py-2 hover:bg-white/10 cursor-pointer">Administrador de dispositivos</div>
                      <div className="my-1 border-t border-gray-600"></div>
                      <div className="px-4 py-2 hover:bg-blue-600 cursor-pointer font-bold text-white bg-white/5" onClick={handleLaunchTool}>Administración de discos</div>
                      <div className="my-1 border-t border-gray-600"></div>
                      <div className="px-4 py-2 hover:bg-white/10 cursor-pointer">Administrador de tareas</div>
                  </div>
              )}
          </div>
      );
  }

  // TOOL VIEW (DARK MODE)
  return (
    <div className="w-full h-full bg-[#1e1e1e] flex flex-col font-sans text-sm relative border border-gray-600 rounded-lg shadow-2xl overflow-hidden">
        {/* Window Title Bar */}
        <div className="flex justify-between items-center bg-[#2d2d2d] p-2 border-b border-gray-600 select-none">
            <span className="font-bold pl-2 text-gray-200 flex items-center gap-2">
                <span className="text-lg">💽</span> Administración de Discos
            </span>
            <div className="flex gap-2">
                <button className="w-3 h-3 rounded-full bg-yellow-500"></button>
                <button className="w-3 h-3 rounded-full bg-green-500"></button>
                <button onClick={() => setView('DESKTOP')} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400"></button>
            </div>
        </div>
        
        {/* Mission Banner */}
        <div className="bg-[#333] p-2 text-xs border-b border-gray-600 flex justify-between text-yellow-400">
            <span className="font-mono">MISSION_LOG: {mission}</span>
            <span className="font-bold text-gray-400">Disco 0: {DISK_SIZE_GB} GB</span>
        </div>

        <div className="flex-1 p-6 bg-[#1e1e1e] flex flex-col gap-6 overflow-y-auto">
            {/* Visual Disk Bar */}
            <div className="flex flex-col gap-1">
                <div className="text-gray-400 text-xs">Disco 0 (Básico)</div>
                <div className="flex w-full h-28 border border-gray-600 bg-[#121212]">
                    {partitions.map(p => (
                        <div 
                            key={p.id}
                            onClick={() => { setSelectedId(p.id); setShowCreateForm(false); }}
                            style={{ width: `${(p.sizeGB / DISK_SIZE_GB) * 100}%` }}
                            className={`h-full border-r border-[#1e1e1e] flex items-center justify-center cursor-pointer relative transition-all duration-200
                                ${p.type === 'Unallocated' 
                                    ? 'bg-[repeating-linear-gradient(45deg,#000,#000_10px,#222_10px,#222_20px)] text-gray-500' 
                                    : 'bg-blue-900/40 border-t-4 border-t-blue-500 hover:bg-blue-800/50 text-white'}
                                ${selectedId === p.id ? 'ring-2 ring-white z-10' : ''}
                            `}
                        >
                            <div className="p-2 text-center min-w-[60px] overflow-hidden">
                                <div className="font-bold truncate">{p.label}</div>
                                <div className="text-xs opacity-70">{p.sizeGB} GB</div>
                                <div className="text-[10px] uppercase tracking-wider">{p.type}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Controls Panel */}
            <div className="border border-gray-600 p-4 bg-[#252526] rounded">
                <h3 className="font-bold mb-4 border-b border-gray-600 pb-2 text-gray-300">
                    Acciones: <span className="text-blue-400">{partitions.find(p => p.id === selectedId)?.label || 'Ninguna'}</span>
                </h3>
                
                {selectedId && partitions.find(p => p.id === selectedId)?.type === 'Unallocated' && (
                    !showCreateForm ? (
                        <button 
                            onClick={() => { setNewPartSize(partitions.find(p => p.id === selectedId)!.sizeGB); setShowCreateForm(true); }} 
                            className="px-6 py-2 bg-blue-700 text-white rounded hover:bg-blue-600 transition-colors shadow-lg"
                        >
                            + Nuevo Volumen Simple
                        </button>
                    ) : (
                        <div className="bg-[#333] p-4 rounded border border-gray-500 animate-fade-in-up">
                            <h4 className="text-white mb-2 font-bold">Asistente de creación</h4>
                            <div className="mb-3">
                                <label className="block text-xs text-gray-400 mb-1">Tamaño en MB:</label>
                                <input type="number" value={newPartSize} onChange={e => setNewPartSize(Number(e.target.value))} className="bg-black border border-gray-600 p-1 text-white w-32 focus:border-blue-500 outline-none" />
                            </div>
                            <div className="mb-4">
                                <label className="block text-xs text-gray-400 mb-1">Sistema de archivos:</label>
                                <select value={newPartType} onChange={e => setNewPartType(e.target.value as any)} className="bg-black border border-gray-600 p-1 text-white w-32 outline-none">
                                    <option value="NTFS">NTFS</option>
                                    <option value="exFAT">exFAT</option>
                                </select>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={handleCreateSubmit} className="bg-green-700 hover:bg-green-600 text-white px-4 py-1 rounded text-xs">Finalizar</button>
                                <button onClick={() => setShowCreateForm(false)} className="bg-red-700 hover:bg-red-600 text-white px-4 py-1 rounded text-xs">Cancelar</button>
                            </div>
                        </div>
                    )
                )}

                {selectedId && partitions.find(p => p.id === selectedId)?.type !== 'Unallocated' && (
                     <div className="flex gap-3">
                        <button onClick={() => alert("Formateo rápido completado.")} className="px-4 py-2 bg-gray-700 border border-gray-600 text-gray-200 hover:bg-gray-600 rounded">Formatear...</button>
                        <button onClick={handleDelete} className="px-4 py-2 bg-red-900/30 text-red-400 border border-red-900 hover:bg-red-900/50 rounded">Eliminar Volumen</button>
                     </div>
                )}
            </div>
        </div>
    </div>
  );
};

export default PartitionSimulator;

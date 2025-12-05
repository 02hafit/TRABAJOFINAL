
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import { MODULES } from './data';
import LessonView from './components/LessonView';
import { getProgress, addXp, markLessonComplete } from './utils/storage';
import { UserProgress } from './types';
import BiosSimulator from './components/simulators/BiosSimulator';
import DeviceManagerSimulator from './components/simulators/DeviceManagerSimulator';
import PartitionSimulator from './components/simulators/PartitionSimulator';
import HelpDeskSimulator from './components/simulators/HelpDeskSimulator';
import VirtualBoxSimulator from './components/simulators/VirtualBoxSimulator';
import PracticeSimulator from './components/PracticeSimulator';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [progress, setProgress] = useState<UserProgress>(getProgress());
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  
  // State for independent simulator view
  const [activeSimulator, setActiveSimulator] = useState<string | null>(null);
  const [simKey, setSimKey] = useState(0); // Used to force reset simulator components

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const handleLessonComplete = (lessonId: string, xp: number) => {
    if (!progress.completedLessons.includes(lessonId)) {
        const newProgress = addXp(xp);
        markLessonComplete(lessonId);
        setProgress({ ...newProgress, completedLessons: [...newProgress.completedLessons, lessonId] });
        alert(`¡LECCIÓN COMPLETADA! +${xp} XP`);
    }
    setActiveLessonId(null);
    setActiveTab('lecciones');
  };

  const handleSimStart = (simId: string) => {
     setActiveSimulator(simId);
     setSimKey(0); // Reset state on open
  };

  const handleSimReset = () => {
      if (confirm("¿Reiniciar la simulación actual? Perderás el progreso no guardado.")) {
          setSimKey(prev => prev + 1); // Changing key forces React to remount component
      }
  };

  const handleSimComplete = (success: boolean) => {
      if (success) {
          // Add some generic XP for practice
          const newProgress = addXp(50);
          setProgress(newProgress);
      }
      setActiveSimulator(null);
  };

  // Render content based on tabs
  const renderContent = () => {
    if (activeTab === 'dashboard') {
        return (
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-neon-panel border border-neon-cyan/50 p-6 rounded-lg shadow-neon-cyan relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-20 text-6xl group-hover:scale-110 transition-transform">⚡</div>
                        <h3 className="text-gray-400 text-sm font-mono mb-1">NIVEL ACTUAL</h3>
                        <div className="text-5xl font-bold text-neon-cyan font-cyber">{progress.level}</div>
                        <div className="text-sm text-neon-pink mt-2 font-mono">{(progress.xp % 1000)} / 1000 XP para el siguiente nivel</div>
                    </div>
                    <div className="bg-neon-panel border border-neon-green/50 p-6 rounded-lg shadow-neon-green relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-20 text-6xl group-hover:scale-110 transition-transform">📚</div>
                        <h3 className="text-gray-400 text-sm font-mono mb-1">LECCIONES</h3>
                        <div className="text-5xl font-bold text-neon-green font-cyber">{progress.completedLessons.length}</div>
                        <div className="text-sm text-green-400 mt-2 font-mono">Completadas con éxito</div>
                    </div>
                    <div className="bg-neon-panel border border-purple-500/50 p-6 rounded-lg shadow-neon-pink relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-20 text-6xl group-hover:scale-110 transition-transform">🏆</div>
                        <h3 className="text-gray-400 text-sm font-mono mb-1">LOGROS</h3>
                        <div className="text-5xl font-bold text-purple-400 font-cyber">0</div>
                        <div className="text-sm text-purple-300 mt-2 font-mono">Insignias desbloqueadas</div>
                    </div>
                </div>

                <div className="bg-black/40 border border-gray-700 rounded-lg p-6">
                    <h3 className="text-xl text-white font-cyber mb-4 border-b border-gray-700 pb-2">ÚLTIMAS NOVEDADES DEL SISTEMA</h3>
                    <div className="font-mono text-sm text-gray-400 space-y-2">
                        <p>> Sistema iniciado correctamente...</p>
                        <p>> Cargando módulos de aprendizaje v2.0...</p>
                        <p>> Simuladores listos: BIOS, Disco, Drivers, VirtualBox.</p>
                        <p className="text-neon-cyan animate-pulse">> Esperando input del usuario...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (activeTab === 'lecciones') {
        if (activeLessonId) {
            // Find lesson
            let foundLesson = null;
            MODULES.forEach(m => {
                const l = m.lessons.find(ls => ls.id === activeLessonId);
                if (l) foundLesson = l;
            });

            if (foundLesson) {
                return <LessonView lesson={foundLesson} onComplete={() => handleLessonComplete(activeLessonId!, foundLesson!.xpReward)} />;
            }
        }

        return (
            <div className="space-y-8">
                {MODULES.map(module => (
                    <div key={module.id} className="bg-neon-panel border border-gray-700 rounded-lg overflow-hidden">
                        <div className="bg-gray-800/50 p-4 border-b border-gray-600 flex justify-between items-center">
                            <div>
                                <h3 className="text-xl font-cyber text-neon-cyan">{module.title}</h3>
                                <p className="text-sm text-gray-400">{module.description}</p>
                            </div>
                        </div>
                        <div className="p-4 grid gap-4">
                            {module.lessons.map(lesson => {
                                const isCompleted = progress.completedLessons.includes(lesson.id);
                                return (
                                    <div key={lesson.id} className="flex items-center justify-between bg-black/30 p-4 rounded border border-gray-700 hover:border-neon-cyan transition-colors group">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${isCompleted ? 'bg-neon-green text-black' : 'bg-gray-700 text-gray-400'}`}>
                                                {isCompleted ? '✓' : '!'}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-200 group-hover:text-white">{lesson.title}</h4>
                                                <span className="text-xs text-neon-pink font-mono">+{lesson.xpReward} XP</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            {lesson.simulatorId && (
                                                <button 
                                                    onClick={() => handleSimStart(lesson.simulatorId!)}
                                                    className="px-3 py-1 text-xs border border-neon-yellow text-neon-yellow rounded hover:bg-neon-yellow/10"
                                                >
                                                    PRÁCTICA
                                                </button>
                                            )}
                                            <button 
                                                onClick={() => setActiveLessonId(lesson.id)}
                                                className={`px-4 py-2 text-sm font-bold rounded transition-all
                                                    ${isCompleted 
                                                        ? 'bg-transparent border border-gray-600 text-gray-500 hover:text-white' 
                                                        : 'bg-neon-cyan/20 border border-neon-cyan text-neon-cyan hover:bg-neon-cyan/40 hover:shadow-neon-cyan'
                                                    }`}
                                            >
                                                {isCompleted ? 'REPASAR' : 'INICIAR'}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (activeTab === 'simuladores' || activeTab === 'practica') {
        const sims = [
            { id: 'sim-bios', title: 'Simulador BIOS UEFI', icon: '⚙️', desc: 'Configura fecha, arranque y virtualización.' },
            { id: 'sim-disk', title: 'Administrador de Discos', icon: '💽', desc: 'Crea particiones, formatea y gestiona volúmenes.' },
            { id: 'sim-devman', title: 'Drivers y Dispositivos', icon: '🔌', desc: 'Soluciona conflictos de hardware y drivers.' },
            { id: 'sim-vbox', title: 'VirtualBox Lab', icon: '📦', desc: 'Crea y configura máquinas virtuales.' },
            { id: 'sim-helpdesk', title: 'Mesa de Ayuda', icon: '🎧', desc: 'Atiende tickets de clientes reales.' },
            { id: 'practice-3d', title: 'Taller Hardware 3D', icon: '🛠️', desc: 'Diagnóstico físico y mantenimiento.' },
        ];

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sims.map(sim => (
                    <div key={sim.id} className="bg-neon-panel border border-gray-700 hover:border-neon-pink rounded-xl p-6 flex flex-col items-center text-center transition-all hover:-translate-y-2 hover:shadow-neon-pink group">
                        <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{sim.icon}</div>
                        <h3 className="text-xl font-cyber text-white mb-2">{sim.title}</h3>
                        <p className="text-sm text-gray-400 mb-6">{sim.desc}</p>
                        <button 
                            onClick={() => handleSimStart(sim.id)}
                            className="mt-auto px-8 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-bold text-white shadow-lg hover:shadow-neon-pink transition-all"
                        >
                            EJECUTAR
                        </button>
                    </div>
                ))}
            </div>
        );
    }
    
    return null;
  };

  return (
    <Layout progress={progress} activeTab={activeTab} onNavigate={setActiveTab}>
      {renderContent()}

      {/* FULL SCREEN SIMULATOR OVERLAY */}
      {activeSimulator && (
        <div className="fixed inset-0 z-50 bg-black/90 flex flex-col p-4 md:p-8 animate-fade-in-up">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-cyber text-neon-cyan animate-pulse">
                    EJECUTANDO: {activeSimulator.toUpperCase()}
                </h2>
                <div className="flex gap-4">
                    <button 
                        onClick={handleSimReset}
                        className="px-6 py-2 border border-yellow-500 text-yellow-500 hover:bg-yellow-500/20 font-mono font-bold rounded shadow-[0_0_10px_rgba(234,179,8,0.3)] transition-all"
                    >
                        ↻ REINICIAR
                    </button>
                    <button 
                        onClick={() => setActiveSimulator(null)}
                        className="px-6 py-2 border border-red-500 text-red-500 hover:bg-red-500/20 font-mono font-bold rounded shadow-[0_0_10px_rgba(239,68,68,0.5)] transition-all"
                    >
                        ✖ ABORTAR
                    </button>
                </div>
            </div>
            
            <div className="flex-1 bg-gray-900 rounded-lg overflow-hidden border-2 border-neon-cyan/30 shadow-2xl relative">
                {/* The 'key' prop forces React to remount the component when it changes */}
                {activeSimulator === 'sim-bios' && <BiosSimulator key={simKey} onComplete={handleSimComplete} userLevel={progress.level} />}
                {activeSimulator === 'sim-disk' && <PartitionSimulator key={simKey} onComplete={handleSimComplete} />}
                {activeSimulator === 'sim-devman' && <DeviceManagerSimulator key={simKey} onComplete={handleSimComplete} userLevel={progress.level} />}
                {activeSimulator === 'sim-helpdesk' && <HelpDeskSimulator key={simKey} onTicketSolved={handleSimComplete} userLevel={progress.level} />}
                {activeSimulator === 'sim-vbox' && <VirtualBoxSimulator key={simKey} onComplete={handleSimComplete} />}
                {activeSimulator === 'practice-3d' && <PracticeSimulator key={simKey} onComplete={handleSimComplete} />}
            </div>
            
            <div className="mt-2 text-center text-xs text-gray-500 font-mono">
                SIMULATION ENVIRONMENT // V.1.0 // SECURE CONNECTION
            </div>
        </div>
      )}
    </Layout>
  );
}

export default App;

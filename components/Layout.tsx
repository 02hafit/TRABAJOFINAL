
import React, { useState, useEffect } from 'react';
import { UserProgress } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  progress: UserProgress;
  activeTab: string;
  onNavigate: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, progress, activeTab, onNavigate }) => {
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [showInstallHelp, setShowInstallHelp] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setInstallPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (!installPrompt) {
        setShowInstallHelp(true);
        return;
    }
    // Show the install prompt
    installPrompt.prompt();
    // Wait for the user to respond to the prompt
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  return (
    <div className="cyber-perspective overflow-hidden">
      <div className="cyber-container w-[95vw] h-[90vh] flex flex-col md:flex-row bg-neon-dark/90 border border-neon-cyan/50 rounded-lg shadow-neon-cyan overflow-hidden relative">
        
        {/* Decorative Screws */}
        <div className="absolute top-2 left-2 w-3 h-3 border border-gray-500 rounded-full flex items-center justify-center opacity-50"><div className="w-full h-[1px] bg-gray-500 rotate-45"></div></div>
        <div className="absolute top-2 right-2 w-3 h-3 border border-gray-500 rounded-full flex items-center justify-center opacity-50"><div className="w-full h-[1px] bg-gray-500 rotate-45"></div></div>
        <div className="absolute bottom-2 left-2 w-3 h-3 border border-gray-500 rounded-full flex items-center justify-center opacity-50"><div className="w-full h-[1px] bg-gray-500 rotate-45"></div></div>
        <div className="absolute bottom-2 right-2 w-3 h-3 border border-gray-500 rounded-full flex items-center justify-center opacity-50"><div className="w-full h-[1px] bg-gray-500 rotate-45"></div></div>

        {/* Sidebar */}
        <aside className="w-full md:w-72 bg-black/60 border-r border-neon-cyan/30 flex flex-col z-10 backdrop-blur-md">
          <div className="p-6 border-b border-neon-cyan/30 bg-gradient-to-r from-neon-dark to-transparent">
            <h1 className="text-3xl font-cyber text-neon-cyan drop-shadow-[0_0_10px_rgba(0,243,255,0.8)] tracking-tighter italic">
              IT<span className="text-neon-pink">MASTER</span>
            </h1>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></div>
              <p className="text-xs text-neon-green tracking-widest font-mono">SYSTEM_READY</p>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-3 overflow-y-auto">
            {[
              { id: 'dashboard', label: 'Panel de Control', icon: '📊' },
              { id: 'lecciones', label: 'Academia', icon: '🎓' },
              { id: 'simuladores', label: 'Simuladores', icon: '🕹️' },
              { id: 'practica', label: 'Taller 3D', icon: '🔧' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full text-left px-4 py-4 rounded border transition-all duration-300 uppercase tracking-wide font-cyber text-sm flex items-center gap-3
                  ${activeTab === item.id 
                    ? 'bg-neon-cyan/20 border-neon-cyan text-neon-cyan shadow-[0_0_15px_rgba(0,243,255,0.3)] translate-x-2' 
                    : 'bg-transparent border-transparent hover:bg-white/5 hover:text-white text-gray-400 hover:border-gray-600'}`}
              >
                <span className="text-xl filter drop-shadow-md">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-neon-pink/30 bg-gradient-to-t from-neon-pink/10 to-transparent">
            {/* Install Button */}
            <button 
                onClick={handleInstallClick}
                className="w-full mb-4 py-2 bg-yellow-400/10 border border-yellow-400 text-yellow-400 font-bold text-xs hover:bg-yellow-400 hover:text-black transition-all uppercase tracking-widest flex items-center justify-center gap-2 group"
            >
                <span className="group-hover:animate-bounce">⬇</span> INSTALAR APP
            </button>

            <div className="flex justify-between items-end mb-2 font-mono">
              <span className="text-neon-pink font-bold text-lg">NIVEL {progress.level}</span>
              <span className="text-xs text-neon-cyan animate-pulse">{progress.xp} XP</span>
            </div>
            <div className="w-full h-3 bg-gray-900 rounded-none border border-gray-600 relative overflow-hidden group">
              <div 
                className="h-full bg-gradient-to-r from-neon-pink to-purple-600 shadow-neon-pink transition-all duration-700 ease-out"
                style={{ width: `${(progress.xp % 1000) / 10}%` }}
              ></div>
              {/* Shine effect */}
              <div className="absolute top-0 left-0 w-full h-full bg-white/20 -skew-x-45 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto relative bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
           <div className="absolute top-0 right-0 p-4 pointer-events-none opacity-40">
              <div className="text-[10px] text-neon-cyan font-mono text-right leading-3">
                SYS.V.3.1.2<br/>
                MEM: OK<br/>
                GPU: READY<br/>
              </div>
           </div>
          {children}
        </main>

        {/* Installation Help Modal */}
        {showInstallHelp && (
            <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowInstallHelp(false)}>
                <div className="bg-gray-900 border-2 border-neon-cyan p-6 max-w-md w-full rounded-lg shadow-[0_0_30px_rgba(0,243,255,0.3)] relative" onClick={e => e.stopPropagation()}>
                    <button onClick={() => setShowInstallHelp(false)} className="absolute top-2 right-2 text-gray-500 hover:text-white">✕</button>
                    <h2 className="text-xl font-cyber text-neon-cyan mb-4">OPCIONES DE INSTALACIÓN</h2>
                    
                    <div className="space-y-4 font-mono text-sm text-gray-300">
                        <div className="p-3 border border-gray-700 rounded bg-black/40">
                            <h3 className="font-bold text-white mb-1">🖥️ Windows / PC</h3>
                            <p>Busca el icono <span className="inline-block border border-gray-500 px-1 rounded">⬇</span> o <span className="inline-block border border-gray-500 px-1 rounded">⊕</span> en la barra de direcciones de tu navegador (arriba a la derecha) para instalar como aplicación nativa (.exe).</p>
                        </div>

                        <div className="p-3 border border-gray-700 rounded bg-black/40">
                            <h3 className="font-bold text-white mb-1">📱 Android (.APK)</h3>
                            <p>1. Abre el menú del navegador (⋮).</p>
                            <p>2. Selecciona <strong>"Instalar aplicación"</strong> o <strong>"Agregar a pantalla de inicio"</strong>.</p>
                        </div>

                         <div className="p-3 border border-gray-700 rounded bg-black/40">
                            <h3 className="font-bold text-white mb-1">🍎 iOS (iPhone)</h3>
                            <p>Toca el botón <strong>Compartir</strong> y selecciona <strong>"Agregar al inicio"</strong>.</p>
                        </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-gray-800 text-xs text-gray-500 text-center">
                        Para generar ejecutables reales, usa el código fuente proporcionado con Electron (PC) o Capacitor (Móvil).
                    </div>
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default Layout;

import React, { useState, useEffect } from 'react';

interface VBoxProps {
    onComplete: (success: boolean) => void;
}

const VirtualBoxSimulator: React.FC<VBoxProps> = ({ onComplete }) => {
    const [step, setStep] = useState(1); // 1: Main, 2: Wizard, 3: Running
    const [simLevel, setSimLevel] = useState(1);
    const [mission, setMission] = useState('');
    
    // VM State
    const [vmConfig, setVmConfig] = useState({ name: '', os: 'Windows 10', ram: 2048 });
    const [vms, setVms] = useState<{name: string, os: string, ram: number, status: string}[]>([]);
    const [selectedVmIndex, setSelectedVmIndex] = useState<number | null>(null);
    const [consoleOutput, setConsoleOutput] = useState<string[]>([]);

    useEffect(() => {
        switch(simLevel) {
            case 1: setMission("Nivel 1: Crea una VM de Windows 10 con al menos 2GB de RAM."); break;
            case 2: setMission("Nivel 2: Crea una VM de Windows 11 con 8GB de RAM y ARRANCA el sistema."); break;
            case 3: setMission("Nivel 3: Crea un servidor Ubuntu con 4GB de RAM exactas."); break;
            default: setMission(`Nivel ${simLevel}: Experimentación libre.`); break;
        }
    }, [simLevel]);

    const handleCreate = () => {
        if (!vmConfig.name) { alert("Ponle nombre!"); return; }
        
        const newVm = { ...vmConfig, status: 'Apagada' };
        setVms([...vms, newVm]);
        setStep(1); // Back to main
    };

    const handleStart = () => {
        if (selectedVmIndex === null) return;
        
        // Validation Logic
        const vm = vms[selectedVmIndex];
        let passed = false;
        let reason = "";

        if (simLevel === 1) {
            if (vm.os.includes('Windows 10') && vm.ram >= 2048) passed = true;
            else reason = "Requiere Win10 y >= 2048MB RAM";
        } else if (simLevel === 2) {
             if (vm.os.includes('Windows 11') && vm.ram >= 8192) passed = true;
             else reason = "Requiere Win11 y >= 8192MB RAM";
        } else if (simLevel === 3) {
            if (vm.os.includes('Ubuntu') && vm.ram === 4096) passed = true;
            else reason = "Requiere Ubuntu y EXACTO 4096MB RAM";
        } else {
            passed = true;
        }

        // Animation Sequence
        setStep(3); // Show Console
        setConsoleOutput([`Booting ${vm.name}...`, "BIOS Check... OK", "Loading Kernel...", "Mounting /dev/sda1...", "System initializing..."]);

        setTimeout(() => {
            if (passed) {
                setConsoleOutput(prev => [...prev, "✅ SYSTEM READY", "LOGIN SUCCESSFUL"]);
                setTimeout(() => {
                    alert(`🚀 ¡MÁQUINA FUNCIONAL! Nivel ${simLevel} Completado.`);
                    setSimLevel(l => l + 1);
                    setStep(1);
                    setVms(prev => {
                        const copy = [...prev];
                        copy[selectedVmIndex].status = "Corriendo";
                        return copy;
                    });
                    onComplete(true);
                }, 1000);
            } else {
                setConsoleOutput(prev => [...prev, "❌ KERNEL PANIC: Requisitos no cumplidos", `ERROR: ${reason}`]);
                setTimeout(() => {
                    alert("Fallo en el arranque: " + reason);
                    setStep(1);
                }, 2000);
            }
        }, 2000);
    };

    return (
        <div className="bg-gray-300 text-black p-1 rounded-lg shadow-2xl border-2 border-gray-500 max-w-4xl mx-auto font-sans text-sm h-[500px] flex flex-col relative overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-gray-200 to-gray-400 p-2 flex justify-between items-center border-b border-gray-400">
                <span className="font-bold text-gray-700">Oracle VM VirtualBox Manager</span>
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">{mission}</span>
            </div>

            {/* Toolbar */}
            <div className="flex space-x-4 bg-gray-100 p-2 border-b border-gray-300 shadow-sm z-10">
                <button onClick={() => setStep(2)} className="group flex flex-col items-center px-4 py-1 hover:bg-blue-100 rounded border border-transparent hover:border-blue-300 transition-all">
                    <div className="text-blue-500 text-2xl group-hover:-translate-y-1 transition-transform">☀️</div>
                    <span className="text-xs font-bold text-gray-600">Nueva</span>
                </button>
                <button 
                    onClick={handleStart} 
                    disabled={selectedVmIndex === null || step === 3}
                    className={`group flex flex-col items-center px-4 py-1 rounded border border-transparent transition-all
                        ${selectedVmIndex !== null ? 'hover:bg-green-100 hover:border-green-300 cursor-pointer' : 'opacity-40 cursor-not-allowed grayscale'}`}
                >
                    <div className="text-green-600 text-2xl group-hover:-translate-y-1 transition-transform">➡️</div>
                    <span className="text-xs font-bold text-gray-600">Iniciar</span>
                </button>
            </div>

            <div className="flex flex-1 overflow-hidden">
                {/* VM List Sidebar */}
                <div className="w-64 bg-white border-r border-gray-300 p-2 overflow-y-auto">
                    {vms.map((vm, i) => (
                        <div 
                            key={i} 
                            onClick={() => setSelectedVmIndex(i)}
                            className={`p-2 mb-1 border rounded cursor-pointer flex items-center gap-2
                                ${selectedVmIndex === i ? 'bg-blue-600 text-white border-blue-700' : 'bg-gray-50 hover:bg-blue-50 text-gray-800'}`}
                        >
                            <div className="text-xl">🖥️</div>
                            <div>
                                <div className="font-bold text-sm">{vm.name}</div>
                                <div className={`text-xs ${selectedVmIndex === i ? 'text-blue-200' : 'text-gray-500'}`}>{vm.status}</div>
                            </div>
                        </div>
                    ))}
                    {vms.length === 0 && <div className="text-gray-400 italic text-center mt-8 text-xs">No hay máquinas virtuales.<br/>Crea una nueva.</div>}
                </div>

                {/* Main Content Area */}
                <div className="flex-1 bg-gray-200 relative">
                    {step === 1 && (
                        <div className="flex flex-col items-center justify-center h-full opacity-50">
                            <div className="text-6xl mb-4 grayscale">🐢</div>
                            <h2 className="text-2xl font-bold text-gray-600">VirtualBox</h2>
                            <p>Bienvenido. Selecciona una VM o crea una nueva.</p>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-20 flex items-center justify-center p-8">
                            <div className="bg-white p-6 shadow-2xl border border-gray-400 rounded w-96 animate-fade-in-up">
                                <h3 className="text-lg font-bold border-b mb-4 pb-2 text-gray-800">Crear Máquina Virtual</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold mb-1">Nombre:</label>
                                        <input 
                                            type="text" 
                                            className="w-full border p-2 bg-gray-50 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                                            value={vmConfig.name}
                                            onChange={(e) => setVmConfig({...vmConfig, name: e.target.value})}
                                            placeholder="Ej: Mi Windows"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold mb-1">Sistema Operativo:</label>
                                        <select 
                                            className="w-full border p-2 bg-gray-50 rounded"
                                            value={vmConfig.os}
                                            onChange={(e) => setVmConfig({...vmConfig, os: e.target.value})}
                                        >
                                            <option>Windows 10 (64-bit)</option>
                                            <option>Windows 11 (64-bit)</option>
                                            <option>Ubuntu (64-bit)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold mb-1">Memoria RAM:</label>
                                        <div className="flex items-center gap-2">
                                            <input 
                                                type="range" min="1024" max="16384" step="1024"
                                                className="flex-1"
                                                value={vmConfig.ram}
                                                onChange={(e) => setVmConfig({...vmConfig, ram: parseInt(e.target.value)})}
                                            />
                                            <span className="font-mono text-blue-700 font-bold w-16 text-right">{vmConfig.ram} MB</span>
                                        </div>
                                        <div className="w-full h-1 bg-gradient-to-r from-green-400 via-yellow-400 to-red-500 mt-1 rounded"></div>
                                    </div>
                                    <div className="flex justify-end space-x-2 mt-6 pt-4 border-t">
                                        <button onClick={() => setStep(1)} className="px-4 py-2 border rounded hover:bg-gray-100 text-sm">Cancelar</button>
                                        <button onClick={handleCreate} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 shadow-lg transform hover:scale-105 transition-all text-sm font-bold">Crear</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="absolute inset-0 bg-black z-30 p-8 font-mono text-white flex flex-col">
                            <div className="border border-gray-600 flex-1 p-4 overflow-hidden relative shadow-[0_0_20px_rgba(0,255,0,0.2)]">
                                {consoleOutput.map((line, i) => (
                                    <div key={i} className={`mb-1 ${line.includes('ERROR') || line.includes('PANIC') ? 'text-red-500' : line.includes('SUCCESS') ? 'text-green-400' : 'text-gray-300'}`}>
                                        {line}
                                    </div>
                                ))}
                                <div className="animate-pulse">_</div>
                            </div>
                            <div className="mt-2 text-center text-xs text-gray-500">Oracle VM VirtualBox - Running...</div>
                        </div>
                    )}
                </div>
            </div>
            
            <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: scale(0.9); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.2s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default VirtualBoxSimulator;
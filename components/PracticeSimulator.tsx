
import React, { useState } from 'react';

interface PracticeProps {
    onComplete: (success: boolean) => void;
}

const steps = [
    { 
        id: 'start', 
        text: 'SITUACIÓN: El PC no da video. Tapa lateral abierta. ¿Primer paso?', 
        img: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=1000',
        options: [
            { label: 'Meter la mano y tocar la RAM', next: 'fail_static' },
            { label: 'Desconectar cable de poder y usar manilla antiestática', next: 'step2' }
        ]
    },
    { id: 'fail_static', text: '⚡ ¡ERROR FATAL! Descargaste estática en la RAM. Componente quemado.', type: 'fail' },
    { 
        id: 'step2', 
        text: 'Seguro. Ahora, ves polvo excesivo en el disipador. ¿Herramienta?', 
        img: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?q=80&w=1000',
        options: [
            { label: 'Aspiradora de casa a máxima potencia', next: 'fail_vacuum' },
            { label: 'Aire comprimido + Brocha antiestática', next: 'step3' }
        ]
    },
    { id: 'fail_vacuum', text: '❌ La aspiradora generó estática y chupó un jumper. Placa madre dañada.', type: 'fail' },
    { 
        id: 'step3', 
        text: 'Limpio. Al sacar la RAM, notas los contactos sucios. ¿Cómo limpias?', 
        img: 'https://www.crucial.com/content/dam/crucial/articles/about-memory/how-to-clean-ram-sticks/clean-ram-stick-eraser.jpg.transform/small-jpg/img.jpg',
        options: [
            { label: 'Borrador de nata (goma blanca) suavemente', next: 'win' },
            { label: 'Trapo húmedo con agua y jabón', next: 'fail_water' }
        ]
    },
    { id: 'fail_water', text: '💧 ¡Cortocircuito! Nunca uses agua en componentes electrónicos.', type: 'fail' },
    { id: 'win', text: '🏆 MANTENIMIENTO EXITOSO. El equipo arranca perfectamente.', type: 'win' }
];

const PracticeSimulator: React.FC<PracticeProps> = ({ onComplete }) => {
    const [currentStepId, setCurrentStepId] = useState('start');
    const step = steps.find(s => s.id === currentStepId);

    const handleNext = (nextId: string) => {
        setCurrentStepId(nextId);
        const nextStep = steps.find(s => s.id === nextId);
        if (nextStep?.type === 'win') {
            setTimeout(() => onComplete(true), 3000);
        } else if (nextStep?.type === 'fail') {
            setTimeout(() => setCurrentStepId('start'), 3000); // Retry
        }
    };

    return (
        <div className="w-full h-[600px] bg-black relative overflow-hidden rounded-xl shadow-[0_0_50px_rgba(0,243,255,0.2)] border border-gray-700 flex flex-col group">
            
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                {step?.img && <img src={step.img} className="w-full h-full object-cover opacity-30 transition-opacity duration-1000 scale-105 group-hover:scale-110 transition-transform duration-[10s]" />}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
                {/* Scanlines */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-1 bg-[length:100%_2px,3px_100%] pointer-events-none"></div>
            </div>

            {/* Content Container */}
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-8">
                
                {/* Status HUD */}
                <div className="absolute top-6 left-6 flex flex-col gap-1 font-mono text-[10px]">
                    <div className="flex items-center gap-2 text-red-500 animate-pulse">
                        <span className="w-2 h-2 bg-red-500 rounded-full"></span> REC
                    </div>
                    <div className="text-neon-cyan">T.O.T: {new Date().toLocaleTimeString()}</div>
                    <div className="text-gray-500">CAM_01 // WORKSHOP</div>
                </div>

                {/* Crosshair Center */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-20">
                    <div className="w-8 h-8 border border-white rounded-full flex items-center justify-center">
                        <div className="w-1 h-1 bg-white rounded-full"></div>
                    </div>
                </div>

                {/* Question / Scenario Box */}
                <div className="max-w-3xl w-full bg-black/60 backdrop-blur-md border border-white/20 p-8 rounded shadow-2xl transform transition-all animate-fade-in-up relative">
                    {/* Decorative corners */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-neon-cyan"></div>
                    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-neon-cyan"></div>
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-neon-cyan"></div>
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-neon-cyan"></div>

                    <h2 className={`text-2xl font-bold mb-6 font-cyber tracking-wide flex items-center gap-3
                        ${step?.type === 'fail' ? 'text-red-500' : step?.type === 'win' ? 'text-neon-green' : 'text-white'}
                    `}>
                        {step?.type === 'fail' ? '⚠️ FALLO CRÍTICO' : step?.type === 'win' ? '✅ SISTEMA RESTAURADO' : '🔧 DIAGNÓSTICO EN PROCESO'}
                    </h2>
                    
                    <p className="text-xl text-gray-200 mb-8 font-mono leading-relaxed border-l-4 border-gray-600 pl-4">{step?.text}</p>

                    {/* Options Grid */}
                    {step?.options && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {step.options.map((opt, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleNext(opt.next)}
                                    className="group relative p-4 bg-gray-900/50 border border-gray-600 hover:border-neon-cyan hover:bg-neon-cyan/5 transition-all rounded text-left overflow-hidden"
                                >
                                    <span className="relative z-10 text-neon-cyan font-mono text-lg font-bold mr-2">[{String.fromCharCode(65+i)}]</span>
                                    <span className="relative z-10 text-gray-300 group-hover:text-white font-sans">{opt.label}</span>
                                </button>
                            ))}
                        </div>
                    )}

                    {/* End State Feedback */}
                    {(step?.type === 'fail' || step?.type === 'win') && (
                        <div className="w-full bg-black/50 p-2 rounded mt-4 text-center font-mono text-xs text-gray-500 border border-gray-800">
                            Rebooting simulation sequence in 3...
                        </div>
                    )}
                </div>
            </div>
            
            <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default PracticeSimulator;

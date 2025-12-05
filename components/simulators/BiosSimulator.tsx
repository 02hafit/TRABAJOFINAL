
import React, { useState, useEffect, useRef } from 'react';
import { BIOS_DATA } from '../../data';
import { BiosMenu } from '../../types';

interface BiosProps {
  onComplete: (success: boolean) => void;
  userLevel: number;
}

const BiosSimulator: React.FC<BiosProps> = ({ onComplete }) => {
  // SYSTEM STATE: 'OFF' | 'POST' | 'BIOS' | 'BOOTING_OS'
  const [systemState, setSystemState] = useState<'OFF' | 'POST' | 'BIOS' | 'BOOTING_OS'>('OFF');
  const [postLines, setPostLines] = useState<string[]>([]);
  
  // BIOS STATE
  const [activeTab, setActiveTab] = useState(0);
  const [selectedRow, setSelectedRow] = useState(0);
  const [biosData, setBiosData] = useState<BiosMenu[]>(JSON.parse(JSON.stringify(BIOS_DATA))); 
  
  // EDITING STATE
  const [isEditingOption, setIsEditingOption] = useState(false); // For select options
  const [isEditingString, setIsEditingString] = useState(false); // For text input (Date)
  const [tempStringValue, setTempStringValue] = useState("");
  
  const [simLevel, setSimLevel] = useState(1);
  const [missionText, setMissionText] = useState('');

  // --- BOOT SEQUENCE LOGIC ---
  const handlePowerOn = () => {
    setSystemState('POST');
    setPostLines([]);
    
    const lines = [
        "American Megatrends, Inc.",
        "BIOS Date: 05/22/2024 14:12:32 Ver: 1.0.4",
        "CPU: Intel(R) Core(TM) i9-12900K CPU @ 3.20GHz",
        "Speed: 3200 MHz",
        "DRAM Clock: 4800 MHz",
        "",
        "Press DEL or F2 to enter setup.",
        "Press F11 for Boot Menu."
    ];

    let delay = 0;
    lines.forEach((line, index) => {
        delay += 600;
        setTimeout(() => {
            setPostLines(prev => [...prev, line]);
            // Auto boot if no key pressed after last line
            if (index === lines.length - 1) {
                setTimeout(() => {
                    setSystemState(prev => prev === 'POST' ? 'BOOTING_OS' : prev);
                }, 3000);
            }
        }, delay);
    });
  };

  // --- KEYBOARD HANDLING ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // POST INTERACTION
      if (systemState === 'POST') {
          if (e.key === 'Delete' || e.key === 'F2') {
              setSystemState('BIOS');
          }
          return;
      }

      // BIOS INTERACTION
      if (systemState === 'BIOS') {
        // Handle String Input Modal (Date)
        if (isEditingString) {
            if (e.key === 'Enter') {
                updateStringValue(tempStringValue);
            } else if (e.key === 'Escape') {
                setIsEditingString(false);
            }
            return;
        }

        // Handle Option Select Modal
        if (isEditingOption) {
            if (e.key === 'Escape') setIsEditingOption(false);
            if (e.key === 'Enter') handleEnter();
            return;
        }

        // Navigation
        if (e.key === 'ArrowRight') setActiveTab((prev) => (prev + 1) % biosData.length);
        if (e.key === 'ArrowLeft') setActiveTab((prev) => (prev - 1 + biosData.length) % biosData.length);
        if (e.key === 'ArrowDown') setSelectedRow((prev) => Math.min(prev + 1, biosData[activeTab].items.length - 1));
        if (e.key === 'ArrowUp') setSelectedRow((prev) => Math.max(prev - 1, 0));
        if (e.key === 'Enter') handleEnter();
        if (e.key === 'F10') validateMission();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [systemState, activeTab, selectedRow, biosData, isEditingOption, isEditingString, tempStringValue]);

  // Mission Logic
  useEffect(() => {
    generateMission(simLevel);
  }, [simLevel]);

  const generateMission = (lvl: number) => {
    switch (lvl) {
        case 1: setMissionText("Misión 1: Entra a la BIOS (SUPR) y cambia la FECHA a 2024."); break;
        case 2: setMissionText("Misión 2: Activa la Virtualización (Intel Virtualization Tech) en Advanced."); break;
        case 3: setMissionText("Misión 3: Seguridad. Activa 'Secure Boot' y pon USB como prioridad."); break;
        default: setMissionText(`Misión Libre: Explora y guarda con F10.`); break;
    }
  };

  const validateMission = () => {
      let passed = false;
      const getVal = (l: string) => {
          for(const m of biosData) for(const i of m.items) if(i.label === l) return i.value;
          return null;
      };

      if (simLevel === 1) {
          const dateVal = String(getVal('System Date'));
          if (dateVal.includes('2024')) passed = true;
      } else if (simLevel === 2) {
          if (getVal('Intel Virtualization Tech') === true) passed = true;
      } else if (simLevel === 3) {
          if (getVal('Secure Boot') === true && getVal('Boot Option #1') === 'USB Kingston') passed = true;
      } else passed = true;

      if (passed) {
          alert("✅ ¡CONFIGURACIÓN CORRECTA! Guardando cambios y reiniciando...");
          setSimLevel(l => l + 1);
          setSystemState('OFF'); 
          onComplete(true);
      } else {
          alert("❌ Configuración incorrecta para la misión actual.");
      }
  };

  const handleEnter = () => {
    const item = biosData[activeTab].items[selectedRow];
    
    if (item.type === 'toggle') {
        const newData = [...biosData];
        newData[activeTab].items[selectedRow].value = !item.value;
        setBiosData(newData);
    } 
    else if (item.type === 'action') {
       if (item.label.includes('Save')) validateMission();
       
       // Handle Date Input properly
       if (item.label.includes('Date')) {
           setTempStringValue(String(item.value));
           setIsEditingString(true);
       }
    } 
    else if (item.options) {
      setIsEditingOption(true);
    }
  };

  const updateOptionValue = (val: any) => {
      const newData = [...biosData];
      newData[activeTab].items[selectedRow].value = val;
      setBiosData(newData);
      setIsEditingOption(false);
  };

  const updateStringValue = (val: string) => {
      const newData = [...biosData];
      newData[activeTab].items[selectedRow].value = val;
      setBiosData(newData);
      setIsEditingString(false);
  };

  // --- RENDERERS ---

  if (systemState === 'OFF') {
      return (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 border-8 border-gray-800 rounded-lg relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-black opacity-90"></div>
              <button 
                onClick={handlePowerOn}
                className="z-10 w-24 h-24 rounded-full border-4 border-gray-700 bg-gray-800 text-gray-500 hover:text-neon-cyan hover:border-neon-cyan hover:shadow-[0_0_30px_#00f3ff] transition-all flex flex-col items-center justify-center group"
              >
                  <span className="text-3xl group-hover:scale-110 transition-transform">⏻</span>
                  <span className="text-xs font-bold mt-1">POWER</span>
              </button>
              <div className="absolute bottom-10 text-gray-500 font-mono animate-pulse">Presiona para encender el PC</div>
          </div>
      );
  }

  if (systemState === 'POST') {
      return (
          <div className="w-full h-full bg-black font-mono p-8 text-white text-lg relative border-8 border-gray-800 rounded-lg">
               <div className="absolute top-4 right-4 text-xs text-gray-500">POST SEQUENCE</div>
               {postLines.map((l, i) => (
                   <div key={i} className="mb-1">{l}</div>
               ))}
               <div className="animate-pulse">_</div>
               {postLines.length > 5 && (
                   <div className="absolute bottom-10 left-0 w-full text-center text-yellow-400 bg-blue-900/30 py-2">
                       ¡RÁPIDO! PRESIONA <span className="font-bold border px-1">SUPR</span> O <span className="font-bold border px-1">F2</span> AHORA
                   </div>
               )}
          </div>
      );
  }

  if (systemState === 'BOOTING_OS') {
      return (
          <div className="w-full h-full bg-black flex items-center justify-center flex-col text-white font-mono border-8 border-gray-800 rounded-lg">
              <div className="text-red-500 text-xl mb-4">NO SE PUDO ENTRAR A LA BIOS</div>
              <p>El sistema operativo arrancó porque no presionaste la tecla a tiempo.</p>
              <button onClick={() => setSystemState('OFF')} className="mt-8 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded">Reiniciar</button>
          </div>
      );
  }

  // BIOS RENDER
  return (
    <div className="w-full h-full bg-[#0000AA] font-mono text-white p-4 border-8 border-gray-800 rounded-lg relative overflow-hidden select-none">
        {/* Mission Toast */}
        <div className="absolute top-2 right-2 z-50 bg-yellow-300 text-black px-4 py-2 font-bold shadow-lg border-2 border-black animate-pulse">
            {missionText}
        </div>

        {/* Header */}
        <div className="flex justify-between border-b-2 border-white mb-2 pb-1 text-gray-300">
            <span>Aptio Setup Utility - Copyright (C) 2024 American Megatrends, Inc.</span>
        </div>

        {/* Tabs */}
        <div className="flex border-b-2 border-white mb-4 bg-white/10">
            {biosData.map((menu, idx) => (
            <div 
                key={idx} 
                className={`px-6 py-1 ${activeTab === idx ? 'bg-white text-[#0000AA] font-bold' : ''}`}
            >
                {menu.title}
            </div>
            ))}
        </div>

        {/* Body */}
        <div className="flex h-3/4">
            <div className="w-2/3 border-r-2 border-white pr-4">
            {biosData[activeTab].items.map((item, idx) => (
                <div 
                    key={idx}
                    className={`flex justify-between px-2 py-1 ${idx === selectedRow ? 'bg-white text-[#0000AA]' : ''}`}
                >
                <span className={item.risk === 'high' ? 'text-red-300' : ''}>{item.label}</span>
                <span>{item.type === 'toggle' ? (item.value ? '[Enabled]' : '[Disabled]') : item.value === 'Enter' ? '>' : `[${item.value}]`}</span>
                </div>
            ))}
            </div>
            <div className="w-1/3 pl-4 text-sm text-gray-200">
                <p className="mb-4 font-bold text-yellow-300">Help:</p>
                <p>{biosData[activeTab].items[selectedRow]?.description}</p>
            </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-4 left-4 right-4 border-t-2 border-white pt-2 flex justify-between text-sm">
            <div>↑↓: Select Item | Enter: Select/Edit | F10: Save & Exit</div>
            <div className="text-yellow-300 font-bold">F10 GUARDAR</div>
        </div>

        {/* Option Select Modal */}
        {isEditingOption && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
                <div className="bg-blue-800 border-2 border-white p-4 min-w-[200px] shadow-[10px_10px_0_rgba(0,0,0,0.5)]">
                    <h4 className="text-center mb-2 font-bold border-b pb-1">Options</h4>
                    {biosData[activeTab].items[selectedRow].options?.map(opt => (
                        <div key={opt} onClick={() => updateOptionValue(opt)} className="cursor-pointer hover:bg-white hover:text-blue-800 px-2">
                            {opt}
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* String Input Modal (Date) */}
        {isEditingString && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
                 <div className="bg-blue-800 border-2 border-white p-6 shadow-[10px_10px_0_rgba(0,0,0,0.5)]">
                    <h4 className="text-center mb-4 font-bold">System Date</h4>
                    <input 
                        type="text" 
                        autoFocus
                        value={tempStringValue}
                        onChange={(e) => setTempStringValue(e.target.value)}
                        className="bg-blue-900 border border-white p-2 w-full text-center text-white font-mono mb-4"
                        placeholder="MM/DD/YYYY"
                    />
                    <div className="text-center text-xs text-gray-300">Format: MM/DD/YYYY<br/>Press ENTER to confirm</div>
                 </div>
            </div>
        )}
    </div>
  );
};

export default BiosSimulator;

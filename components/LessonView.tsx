
import React from 'react';
import { Lesson } from '../types';
import BiosSimulator from './simulators/BiosSimulator';
import DeviceManagerSimulator from './simulators/DeviceManagerSimulator';
import PartitionSimulator from './simulators/PartitionSimulator';
import HelpDeskSimulator from './simulators/HelpDeskSimulator';
import VirtualBoxSimulator from './simulators/VirtualBoxSimulator';

interface LessonViewProps {
  lesson: Lesson;
  onComplete: () => void;
}

const LessonView: React.FC<LessonViewProps> = ({ lesson, onComplete }) => {
  // Enhanced parser
  const renderContent = (text: string) => {
    // Check if it's a table block (rudimentary check for lines starting with |)
    const lines = text.split('\n');
    const nodes: React.ReactNode[] = [];
    
    let inTable = false;
    let tableRows: string[] = [];

    const processTable = () => {
        if (tableRows.length > 0) {
            const header = tableRows[0].split('|').filter(c => c.trim()).map(c => c.trim());
            const rows = tableRows.slice(2).map(r => r.split('|').filter(c => c.trim()).map(c => c.trim())); // Skip separator line

            nodes.push(
                <div key={`table-${nodes.length}`} className="my-6 w-full overflow-hidden rounded border border-neon-cyan/30 shadow-neon-cyan/20">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-neon-cyan/20 text-neon-cyan">
                                {header.map((h, i) => <th key={i} className="p-3 font-bold border-b border-neon-cyan/50">{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, i) => (
                                <tr key={i} className="border-b border-gray-700 hover:bg-white/5 transition-colors">
                                    {row.map((cell, j) => (
                                        <td key={j} className="p-3 text-sm text-gray-300 align-top">{cell}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
            tableRows = [];
        }
    };

    lines.forEach((line, i) => {
        if (line.trim().startsWith('|')) {
            inTable = true;
            tableRows.push(line);
        } else {
            if (inTable) {
                processTable();
                inTable = false;
            }
            // Standard formatting
            if (line.startsWith('###')) nodes.push(<h3 key={i} className="text-xl font-bold text-neon-pink mt-6 mb-2">{line.replace('###', '')}</h3>);
            else if (line.startsWith('*')) nodes.push(<li key={i} className="ml-4 list-disc text-gray-300 mb-1">{line.replace('*', '')}</li>);
            else if (line.trim() !== '') nodes.push(<p key={i} className="mb-2 leading-relaxed text-gray-200">{line}</p>);
        }
    });

    if (inTable) processTable(); // Catch table at end of file

    return nodes;
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="bg-neon-panel border border-neon-cyan/50 p-6 rounded-lg shadow-neon-cyan mb-8">
        <h2 className="text-3xl font-pixel text-neon-cyan mb-4 border-b border-neon-cyan pb-2">{lesson.title}</h2>
        <div className="text-gray-300 font-mono">
            {renderContent(lesson.content)}
        </div>
      </div>

      {/* Simulator Section Link/Embedded (If accessed via lesson, we can show it, but user requested separation) */}
      {/* We will keep a small preview or button if it's integrated, or redirect */}
      {lesson.simulatorId && (
        <div className="mb-8 p-4 border border-dashed border-neon-green rounded bg-green-900/10 text-center">
            <h3 className="text-neon-green font-bold text-xl mb-2 blink">>>> PRÁCTICA RECOMENDADA</h3>
            <p className="mb-4 text-sm text-gray-400">Esta lección tiene un simulador asociado. Ve a la pestaña "Simuladores" para practicar.</p>
        </div>
      )}

      <button 
        onClick={onComplete}
        className="w-full py-4 bg-neon-green/20 border border-neon-green text-neon-green font-bold text-xl hover:bg-neon-green/40 hover:shadow-neon-green transition-all uppercase tracking-widest"
      >
        [ Marcar como Leído (+{lesson.xpReward} XP) ]
      </button>
    </div>
  );
};

export default LessonView;

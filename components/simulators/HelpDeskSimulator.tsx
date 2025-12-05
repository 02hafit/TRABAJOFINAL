
import React, { useState } from 'react';
import { HELP_DESK_TICKETS } from '../../data';
import { Ticket, DialogueNode } from '../../types';

interface HelpDeskProps {
    onTicketSolved: (success: boolean) => void;
    userLevel: number; 
}

const HelpDeskSimulator: React.FC<HelpDeskProps> = ({ onTicketSolved, userLevel }) => {
    const [tickets, setTickets] = useState<Ticket[]>(HELP_DESK_TICKETS);
    const [activeTicket, setActiveTicket] = useState<Ticket | null>(null);
    const [currentNode, setCurrentNode] = useState<DialogueNode | null>(null);
    const [chatHistory, setChatHistory] = useState<{sender: string, text: string}[]>([]);

    const startTicket = (ticket: Ticket) => {
        if (ticket.minLevel > userLevel) {
            alert(`Nivel insuficiente. Necesitas Nivel ${ticket.minLevel} para atender este caso.`);
            return;
        }
        setActiveTicket(ticket);
        const start = ticket.dialogueTree[ticket.startNodeId];
        setCurrentNode(start);
        setChatHistory([{ sender: 'Client', text: start.text }]);
    };

    const handleOptionClick = (nextId: string, optionText: string) => {
        const newHistory = [...chatHistory, { sender: 'Técnico', text: optionText }];

        if (nextId === 'SOLVED') {
            setChatHistory([...newHistory, { sender: 'System', text: '✅ ¡SOLUCIÓN CORRECTA! Cliente satisfecho.' }]);
            setTimeout(() => {
                setTickets(prev => prev.map(t => t.id === activeTicket!.id ? { ...t, status: 'Resolved' } : t));
                setActiveTicket(null);
                onTicketSolved(true);
            }, 2500);
            return;
        }

        if (nextId === 'FAILED') {
            setChatHistory([...newHistory, { sender: 'System', text: '❌ ERROR: La solución no fue efectiva.' }]);
            setTimeout(() => {
                setActiveTicket(null);
                onTicketSolved(false);
            }, 2500);
            return;
        }

        if (activeTicket) {
            const nextNode = activeTicket.dialogueTree[nextId];
            if (nextNode) {
                setCurrentNode(nextNode);
                setTimeout(() => {
                    setChatHistory(prev => [...prev, { sender: 'Client', text: nextNode.text }]);
                }, 500); // Small delay for realism
            }
        }
    };

    return (
        <div className="flex w-full h-[600px] bg-black/80 rounded-xl overflow-hidden border border-neon-cyan/30 shadow-[0_0_30px_rgba(0,243,255,0.1)] relative backdrop-blur-md">
            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/graphy-dark.png')] opacity-20 pointer-events-none"></div>

            {/* Left Panel: Ticket List */}
            <div className={`w-1/3 bg-gray-900/90 border-r border-neon-cyan/20 flex flex-col z-10 transition-all ${activeTicket ? 'hidden md:flex' : 'flex'}`}>
                <div className="p-4 border-b border-neon-cyan/20 bg-neon-cyan/5">
                    <h2 className="text-neon-cyan font-cyber tracking-widest text-lg">TICKETS_ACTIVOS</h2>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                    {tickets.map(ticket => (
                        <div 
                            key={ticket.id}
                            onClick={() => startTicket(ticket)}
                            className={`p-4 border border-gray-700 rounded cursor-pointer transition-all group relative overflow-hidden
                                ${activeTicket?.id === ticket.id ? 'bg-neon-cyan/10 border-neon-cyan' : 'bg-black/40 hover:bg-white/5'}
                                ${ticket.status === 'Resolved' ? 'opacity-40 grayscale' : ''}
                            `}
                        >
                            {/* Hover glow */}
                            <div className="absolute inset-0 bg-neon-cyan/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></div>
                            
                            <div className="relative z-10">
                                <div className="flex justify-between items-center mb-1">
                                    <span className={`text-[10px] font-bold px-1 rounded border ${ticket.priority === 'High' ? 'text-red-400 border-red-500' : 'text-blue-400 border-blue-500'}`}>
                                        {ticket.priority.toUpperCase()}
                                    </span>
                                    {ticket.status === 'Resolved' && <span className="text-green-500 text-xs">✔ RESUELTO</span>}
                                </div>
                                <h4 className="text-gray-200 font-bold font-mono text-sm mb-1">{ticket.subject}</h4>
                                <p className="text-gray-500 text-xs truncate">{ticket.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Panel: Holographic Chat */}
            <div className="flex-1 flex flex-col relative z-10 bg-gradient-to-br from-gray-900 to-black">
                {activeTicket ? (
                    <>
                        <div className="h-16 border-b border-neon-cyan/30 flex items-center justify-between px-6 bg-black/50">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-neon-cyan/20 border border-neon-cyan flex items-center justify-center text-neon-cyan animate-pulse">
                                    👤
                                </div>
                                <div>
                                    <h3 className="text-white font-cyber text-sm">CLIENTE REMOTO</h3>
                                    <p className="text-neon-cyan text-xs font-mono">CONEXIÓN ESTABLE</p>
                                </div>
                            </div>
                            <button onClick={() => setActiveTicket(null)} className="md:hidden text-red-500 text-xs border border-red-500 px-2 py-1 rounded">SALIR</button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {chatHistory.map((msg, i) => (
                                <div key={i} className={`flex ${msg.sender === 'Técnico' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
                                    <div className={`max-w-[75%] p-4 rounded-xl border relative shadow-lg backdrop-blur-sm
                                        ${msg.sender === 'Técnico' 
                                            ? 'bg-blue-900/20 border-blue-500/50 text-blue-100 rounded-tr-none' 
                                            : msg.sender === 'System' 
                                                ? 'bg-green-900/20 border-green-500 text-green-300 w-full text-center font-mono'
                                                : 'bg-gray-800/40 border-gray-600 text-gray-200 rounded-tl-none'}
                                    `}>
                                        <p className="text-sm leading-relaxed">{msg.text}</p>
                                        <span className="text-[10px] opacity-50 absolute bottom-1 right-2">{msg.sender.toUpperCase()}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Interaction Area */}
                        <div className="p-4 border-t border-neon-cyan/20 bg-black/60 backdrop-blur">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {currentNode?.options.map(opt => (
                                    <button 
                                        key={opt.id}
                                        onClick={() => handleOptionClick(opt.nextId, opt.text)}
                                        className="group relative px-4 py-3 bg-gray-900 border border-gray-700 text-gray-300 text-xs text-left hover:border-neon-cyan hover:text-neon-cyan transition-all rounded overflow-hidden"
                                    >
                                        <div className="absolute inset-0 bg-neon-cyan/5 translate-y-full group-hover:translate-y-0 transition-transform duration-200"></div>
                                        <span className="relative z-10 flex items-center gap-2">
                                            <span className="text-neon-pink">➤</span> {opt.text}
                                        </span>
                                    </button>
                                ))}
                                {!currentNode && (
                                    <div className="col-span-2 text-center text-gray-500 font-mono text-xs">
                                        -- COMUNICACIÓN FINALIZADA --
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-600 opacity-50">
                        <div className="text-6xl mb-4 animate-float">📡</div>
                        <h3 className="font-cyber text-xl tracking-widest">ESPERANDO ENLACE...</h3>
                        <p className="font-mono text-xs mt-2">Seleccione un ticket del panel izquierdo.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default HelpDeskSimulator;

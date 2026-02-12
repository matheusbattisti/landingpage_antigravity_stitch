import React from 'react';
import { Bot } from 'lucide-react';

const CodeWindow: React.FC = () => {
    return (
        <div className="relative w-full max-w-lg mx-auto lg:ml-auto perspective-1000">
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/30 to-purple-600/30 blur-3xl rounded-[30px] opacity-70" />

            {/* Main Window */}
            <div className="relative bg-[#0F111A] rounded-xl border border-white/10 shadow-2xl overflow-hidden">
                {/* Title Bar */}
                <div className="flex items-center px-4 py-3 border-b border-white/5 bg-[#13151F]">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                        <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                        <div className="w-3 h-3 rounded-full bg-[#28C840]" />
                    </div>
                    <div className="ml-4 px-3 py-1 bg-white/5 rounded text-xs text-gray-400 font-mono">
                        agent_workflow.py
                    </div>
                </div>

                {/* Code Content */}
                <div className="p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-hidden">
                    <div className="text-pink-400">import <span className="text-white">crewai</span></div>
                    <div className="text-pink-400 mb-4">from <span className="text-white">langchain</span> import <span className="text-white">OpenAI</span></div>

                    <div className="text-gray-500"># Definindo o agente autônomo</div>
                    <div>
                        <span className="text-blue-400">researcher</span> = <span className="text-yellow-400">Agent</span>(
                    </div>
                    <div className="pl-4">
                        <span className="text-purple-300">role</span>=<span className="text-green-400">'Pesquisador Sênior'</span>,
                    </div>
                    <div className="pl-4">
                        <span className="text-purple-300">goal</span>=<span className="text-green-400">'Descobrir tendências de IA'</span>,
                    </div>
                    <div className="pl-4">
                        <span className="text-purple-300">backstory</span>=<span className="text-green-400">'Especialista em análise de dados...'</span>,
                    </div>
                    <div className="pl-4 mb-4">
                        <span className="text-purple-300">verbose</span>=<span className="text-blue-400">True</span>
                    </div>
                    <div>)</div>

                    <div className="text-gray-500 mt-4"># Iniciando tarefa complexa</div>
                    <div>
                        <span className="text-blue-400">task1</span> = <span className="text-yellow-400">Task</span>(
                    </div>
                    <div className="pl-4">
                        <span className="text-purple-300">description</span>=<span className="text-green-400">'Analisar mercado de SaaS em 2024'</span>,
                    </div>
                    <div className="pl-4">
                        <span className="text-purple-300">agent</span>=<span className="text-blue-400">researcher</span>
                    </div>
                </div>

                {/* Floating Card 1: Agent Active */}
                <div className="absolute top-20 -right-8 bg-[#1E293B] border border-white/10 p-3 rounded-lg shadow-xl flex items-center gap-3 animate-pulse">
                    <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                    <div>
                        <div className="text-xs text-white font-medium">Agente Ativo</div>
                        <div className="text-[10px] text-gray-400">Processando dataset...</div>
                    </div>
                </div>

                {/* Floating Card 2: Webhook Received */}
                <div className="absolute bottom-12 -left-8 bg-[#1E293B] border border-white/10 p-3 rounded-lg shadow-xl flex items-center gap-3">
                    <div className="p-1.5 bg-blue-500/20 rounded text-blue-400">
                        <Bot size={16} />
                    </div>
                    <div>
                        <div className="text-xs text-white font-medium">Webhook Recebido</div>
                        <div className="text-[10px] text-gray-400">Status: 200 OK</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CodeWindow;

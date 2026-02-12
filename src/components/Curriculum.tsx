import { CheckCircle2, ChevronDown } from 'lucide-react';

const Curriculum: React.FC = () => {
    const modules = [
        {
            title: "Mindset e Fundamentos de IA",
            items: [
                "A Nova Economia da IA",
                "LLMs vs Agentes: A grande diferença",
                "Setup do Ambiente de Desenvolvimento"
            ]
        },
        {
            title: "Lógica de Programação & Python Moderno",
            items: [
                "Variáveis, Funções e Estruturas de Dados",
                "Consumindo APIs REST com Python",
                "Manipulação de JSON para IA"
            ]
        },
        {
            title: "Automação Visual com n8n",
            items: [
                "Instalação Self-Hosted do n8n",
                "Webhooks e Triggers",
                "Criando seu primeiro Chatbot de Atendimento"
            ]
        },
        {
            title: "Engenharia de Agentes (CrewAI)",
            items: [
                "Arquitetura Multi-Agente",
                "Tools e Memory em Agentes",
                "Projeto: Agente de Pesquisa de Mercado"
            ]
        }
    ];

    return (
        <section id="curriculum" className="py-24 bg-[#0A0A0F] relative">
            <div className="max-w-4xl mx-auto px-6">
                <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-6">
                    <div>
                        <h2 className="text-4xl font-semibold text-white font-[Clash_Display]">Grade Curricular</h2>
                        <p className="text-gray-400 mt-2">Do zero ao sistema autônomo completo.</p>
                    </div>
                    <div className="hidden md:block">
                        <span className="font-mono text-sm px-3 py-1 bg-[#12121A] border border-white/10 rounded text-gray-400">12 MÓDULOS</span>
                    </div>
                </div>

                <div className="space-y-4">
                    {modules.map((mod, index) => (
                        <details key={index} className="group rounded-lg bg-[#12121A] border border-white/5 open:bg-[#1A1A2E] open:border-[#6C5CE7]/30 transition-colors duration-300">
                            <summary className="flex items-center justify-between p-6 cursor-pointer select-none list-none">
                                <div className="flex items-center gap-6">
                                    <span className="font-mono text-gray-500 group-open:text-[#6C5CE7]">0{index + 1}</span>
                                    <h3 className="text-lg font-bold text-white font-body">{mod.title}</h3>
                                </div>
                                <ChevronDown className="text-gray-500 group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="px-6 pb-6 pt-0 pl-[4.5rem] text-gray-400 space-y-3">
                                {mod.items.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3 text-sm">
                                        <CheckCircle2 className="text-[#6C5CE7] w-4 h-4" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </details>
                    ))}
                </div>

                <div className="mt-8 text-center">
                    <p className="text-sm text-gray-500 italic">+ 8 Módulos avançados sobre OpenAI API, Vector Databases, Fine-Tuning e Vendas.</p>
                </div>
            </div>
        </section>
    );
};

export default Curriculum;

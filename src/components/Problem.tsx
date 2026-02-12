import { AlertTriangle, Database, BrainCircuit, Wallet } from 'lucide-react';

const Problem: React.FC = () => {
    const problems = [
        {
            icon: <AlertTriangle className="w-6 h-6 text-orange-400" />,
            title: "Prompts Soltos",
            description: "Você perde horas refinando prompts manualmente para tarefas que deveriam ser automáticas."
        },
        {
            icon: <Database className="w-6 h-6 text-red-400" />,
            title: "Sem Integração",
            description: "Suas ferramentas de IA não conversam com seu CRM, Email ou Banco de Dados."
        },
        {
            icon: <BrainCircuit className="w-6 h-6 text-purple-400" />,
            title: "Memória Curta",
            description: "O ChatGPT esquece o contexto do seu projeto na metade da conversa."
        },
        {
            icon: <Wallet className="w-6 h-6 text-green-400" />,
            title: "Baixo Valor",
            description: "O mercado paga pouco por 'prompts'. Ele paga muito por sistemas autônomos."
        }
    ];

    return (
        <section className="py-24 bg-[#0B0C15]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Pare de Copiar e Colar
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        A maioria dos profissionais está presa no ciclo de prompts manuais. É hora de evoluir para engenharia real.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {problems.map((item, index) => (
                        <div key={index} className="p-6 bg-[#1E293B]/20 border border-white/5 rounded-xl hover:bg-[#1E293B]/40 transition-colors">
                            <div className="mb-4 bg-[#1E293B] p-3 rounded-lg w-fit">
                                {item.icon}
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Problem;

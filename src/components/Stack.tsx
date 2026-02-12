import { FileJson, Workflow, Bot, TrendingUp } from 'lucide-react';

const Stack: React.FC = () => {
    const stack = [
        {
            icon: <FileJson className="w-8 h-8 text-[#3B82F6]" />,
            title: "Python & APIs",
            description: "A base da engenharia. Aprenda a conectar qualquer sistema."
        },
        {
            icon: <Workflow className="w-8 h-8 text-[#06B6D4]" />,
            title: "n8n Mastery",
            description: "Orquestração visual de fluxos complexos em tempo recorde."
        },
        {
            icon: <Bot className="w-8 h-8 text-[#3B82F6]" />,
            title: "CrewAI & LangChain",
            description: "Crie times de agentes autônomos que trabalham para você."
        },
        {
            icon: <TrendingUp className="w-8 h-8 text-[#06B6D4]" />,
            title: "Venda & Escala",
            description: "Como precificar, vender e entregar projetos de 5 e 6 dígitos."
        }
    ];

    return (
        <section id="stack" className="py-24 bg-[#0B0C15] relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        O Novo Stack
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        A tecnologia que você vai dominar.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stack.map((item, index) => (
                        <div key={index} className="p-8 rounded-2xl bg-[#1E293B]/40 border border-white/5 hover:border-[#3B82F6]/50 transition-all hover:-translate-y-1 group">
                            <div className="mb-6 p-4 bg-[#3B82F6]/10 rounded-xl w-fit group-hover:bg-[#3B82F6]/20 transition-colors">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stack;

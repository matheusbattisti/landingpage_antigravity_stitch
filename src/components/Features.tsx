import { Terminal, Zap, Bot, TrendingUp } from 'lucide-react';

const Features: React.FC = () => {
    const features = [
        {
            icon: <Terminal className="w-8 h-8 text-[#3B82F6]" />,
            title: "Fundamentos & Python",
            description: "A lógica por trás da magia. Aprenda a língua que as IAs falam nativamente e construa scripts robustos."
        },
        {
            icon: <Zap className="w-8 h-8 text-[#06B6D4]" />,
            title: "Low-Code (n8n)",
            description: "Construa fluxos complexos em minutos. Integre ferramentas sem digitar uma linha de código quando necessário."
        },
        {
            icon: <Bot className="w-8 h-8 text-[#3B82F6]" />,
            title: "Agentes Autônomos",
            description: "O auge da automação. Crie agentes que planejam, executam e corrigem suas próprias tarefas."
        },
        {
            icon: <TrendingUp className="w-8 h-8 text-[#06B6D4]" />,
            title: "Negócios & Escala",
            description: "Como transformar suas habilidades técnicas em soluções de alto valor e escalar sua operação."
        }
    ];

    return (
        <section id="features" className="py-24 bg-[#0B0C15] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Os 4 Pilares da <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]">Automação</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Domine a stack completa para se tornar um engenheiro de IA irrelevante no mercado tradicional.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="p-8 rounded-2xl bg-[#1E293B]/40 border border-white/5 hover:border-[#3B82F6]/50 transition-all hover:-translate-y-1 group">
                            <div className="mb-6 p-4 bg-[#3B82F6]/10 rounded-xl w-fit group-hover:bg-[#3B82F6]/20 transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;

import { Star } from 'lucide-react';

const Testimonials: React.FC = () => {
    const reviews = [
        {
            name: "Carlos Ferreira",
            role: "Desenvolvedor Full Stack",
            avatar: "C",
            color: "bg-blue-600",
            text: "Simplesmente explodiu minha cabeça. Eu achava que sabia usar IA, mas estava apenas arranhando a superfície. As aulas de n8n valem o curso inteiro."
        },
        {
            name: "Ana Silva",
            role: "Product Owner",
            avatar: "A",
            color: "bg-purple-600",
            text: "Consegui automatizar 80% do meu fluxo de trabalho em 2 semanas. A didática do Matheus é impecável, direto ao ponto e sem enrolação."
        },
        {
            name: "Pedro Santos",
            role: "CTO @ Startup",
            avatar: "P",
            color: "bg-pink-600",
            text: "A arquitetura de agentes que construímos no módulo 4 já está em produção na minha empresa. O ROI foi imediato."
        },
        {
            name: "Mariana Costa",
            role: "Marketing Digital",
            avatar: "M",
            color: "bg-green-600",
            text: "Eu não sou programadora 'raiz', mas consegui acompanhar e criar minhas próprias ferramentas. A parte de Low-code é sensacional."
        },
        {
            name: "Lucas Oliveira",
            role: "Freelancer",
            avatar: "L",
            color: "bg-yellow-600",
            text: "Fechei um contrato de R$ 15k para criar um chatbot inteligente logo após terminar o módulo de OpenAI API. O curso se pagou 30x."
        },
        {
            name: "Fernanda Lima",
            role: "Engenheira de Dados",
            avatar: "F",
            color: "bg-red-600",
            text: "O nível técnico é altíssimo. Nada de 'prompts mágicos', aqui é engenharia de software aplicada a LLMs de verdade."
        }
    ];

    return (
        <section className="py-32 bg-[#0A0A0F]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="font-[Clash_Display] text-3xl md:text-4xl font-semibold text-white mb-4">
                        O que os alunos dizem
                    </h2>
                    <div className="h-1 w-20 bg-gradient-to-r from-[#6C5CE7] to-[#00D2FF] mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reviews.map((review, index) => (
                        <div key={index} className="p-8 rounded-2xl bg-[#12121A] border border-white/5 hover:border-[#6C5CE7]/30 transition-all duration-300">
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>
                            <p className="text-gray-300 mb-6 leading-relaxed text-sm">"{review.text}"</p>

                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center text-white font-bold font-mono`}>
                                    {review.avatar}
                                </div>
                                <div>
                                    <div className="text-white font-semibold text-sm">{review.name}</div>
                                    <div className="text-xs text-gray-500">{review.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

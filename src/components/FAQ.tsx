import { ChevronDown } from 'lucide-react';

const FAQ: React.FC = () => {
    const questions = [
        {
            q: "Preciso saber programar para começar?",
            a: "Não necessariamente. O módulo 1 e 2 cobrem toda a base de lógica e Python do zero. Se você já programa, vai acelerar, mas se não, vai aprender do jeito certo."
        },
        {
            q: "O curso é atualizado?",
            a: "Sim. IA muda toda semana. Nossa grade é viva. Sempre que sai uma feature nova do OpenAI, CrewAI ou n8n, gravamos aulas novas."
        },
        {
            q: "Serve para quem não é da área de TI?",
            a: "Com certeza. Temos advogados, médicos e gestores criando automações para seus próprios negócios. A barreira de entrada caiu muito com IA."
        },
        {
            q: "Por quanto tempo tenho acesso?",
            a: "O acesso é vitalício para essa Turma 02. Você poderá ver e rever as aulas para sempre, incluindo as atualizações futuras."
        },
        {
            q: "Como funciona o suporte?",
            a: "Temos um canal exclusivo e uma comunidade no Discord onde eu e minha equipe tiramos dúvidas técnicas e de carreira diariamente."
        }
    ];

    return (
        <section className="py-24 bg-[#0A0A0F]">
            <div className="max-w-3xl mx-auto px-6">
                <h2 className="font-[Clash_Display] text-3xl font-semibold text-white mb-12 text-center">
                    Perguntas Frequentes
                </h2>

                <div className="space-y-4">
                    {questions.map((item, index) => (
                        <details key={index} className="group bg-[#12121A] border border-white/5 rounded-lg open:bg-[#161621] open:border-[#6C5CE7]/30 transition-all duration-300">
                            <summary className="flex items-center justify-between p-6 cursor-pointer list-none select-none">
                                <h3 className="font-medium text-white pr-8">{item.q}</h3>
                                <ChevronDown className="text-gray-500 group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="px-6 pb-6 pt-0 text-gray-400 text-sm leading-relaxed">
                                {item.a}
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;

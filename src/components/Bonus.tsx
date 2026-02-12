import { Book, MessageSquare, Shield, Trophy } from 'lucide-react';

const Bonus: React.FC = () => {
    const bonuses = [
        {
            icon: <MessageSquare size={24} />,
            title: "Comunidade 'Elo dos Engenheiros'",
            desc: "Networking de alto nível com outros profissionais."
        },
        {
            icon: <Book size={24} />,
            title: "Workshop: Venda de IA",
            desc: "Como precificar, vender e entregar projetos de automação."
        },
        {
            icon: <Shield size={24} />,
            title: "Mentoria de Carreira (Gravada)",
            desc: "O caminho das pedras para vagas internacionais."
        },
        {
            icon: <Trophy size={24} />,
            title: "Certificado Oficial de Conclusão",
            desc: "Válido e reconhecido no mercado de tecnologia."
        }
    ];

    return (
        <section className="py-24 bg-[#0A0A0F] relative">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-[#6C5CE7] font-mono text-sm tracking-widest uppercase mb-2 block">Presentes para você</span>
                    <h2 className="font-[Clash_Display] text-3xl md:text-4xl font-semibold text-white">
                        Bônus Exclusivos
                    </h2>
                </div>

                <div className="space-y-4">
                    {bonuses.map((bonus, index) => (
                        <div key={index} className="flex items-center gap-6 p-6 rounded-xl bg-[#12121A] border border-white/5 hover:bg-[#1A1A2E] transition-colors group">
                            <div className="w-14 h-14 rounded-lg bg-[#6C5CE7]/10 flex items-center justify-center text-[#6C5CE7] group-hover:bg-[#6C5CE7] group-hover:text-white transition-all duration-300">
                                {bonus.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-1">{bonus.title}</h3>
                                <p className="text-gray-400 text-sm">{bonus.desc}</p>
                            </div>
                            <div className="ml-auto hidden md:block">
                                <span className="text-xs font-mono text-[#00D2FF] px-3 py-1 bg-[#00D2FF]/10 rounded border border-[#00D2FF]/20">
                                    GRÁTIS
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Bonus;

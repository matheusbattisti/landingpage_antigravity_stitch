import { ShieldCheck } from 'lucide-react';

const Guarantee: React.FC = () => {
    return (
        <section className="py-20 bg-[#0A0A0F] border-b border-white/5">
            <div className="max-w-3xl mx-auto px-6 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/10 text-green-500 mb-8 border border-green-500/20">
                    <ShieldCheck size={40} />
                </div>
                <h2 className="font-[Clash_Display] text-2xl md:text-3xl font-bold text-white mb-4">
                    Garantia Incondicional de 7 Dias
                </h2>
                <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                    Entre, assista às aulas, baixe o material e teste a comunidade. Se por qualquer motivo você achar que não é para você, basta enviar um único e-mail e devolvemos 100% do seu investimento. Sem perguntas, sem letras miúdas.
                </p>
            </div>
        </section>
    );
};

export default Guarantee;

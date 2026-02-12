import { Check, Lock } from 'lucide-react';

const Pricing: React.FC = () => {
    return (
        <section id="pricing" className="py-32 relative flex justify-center bg-[#0A0A0F]">
            {/* Glow Behind Card */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#6C5CE7]/20 rounded-full blur-[100px] pointer-events-none z-0"></div>

            <div className="relative z-10 w-full max-w-lg px-6">
                <div className="glass-card rounded-2xl p-10 shadow-[0_0_40px_-10px_rgba(108,92,231,0.3)] hover:shadow-[0_0_60px_-5px_rgba(108,92,231,0.5)] transition-shadow duration-500 transform hover:-translate-y-1 border border-[#6C5CE7]/15">

                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <span className="inline-block px-3 py-1 rounded bg-[#00D2FF]/10 text-[#00D2FF] text-xs font-bold tracking-widest mb-3">LIFETIME ACCESS</span>
                            <h3 className="text-2xl font-bold text-white">Engenheiro de IA</h3>
                        </div>
                        <div className="text-right">
                            <p className="text-gray-500 line-through text-sm">R$ 997</p>
                            <p className="font-[Clash_Display] text-4xl font-bold text-white">R$ 497</p>
                            <p className="text-xs text-gray-500 mt-1">ou 12x de R$ 49,90</p>
                        </div>
                    </div>

                    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"></div>

                    <ul className="space-y-4 mb-10">
                        <li className="flex items-center gap-3">
                            <Check className="text-[#00D2FF] w-5 h-5" />
                            <span className="text-gray-200 text-sm">Acesso vitalício a todo o conteúdo</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Check className="text-[#00D2FF] w-5 h-5" />
                            <span className="text-gray-200 text-sm">12 Módulos (Python, n8n, CrewAI)</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Check className="text-[#00D2FF] w-5 h-5" />
                            <span className="text-gray-200 text-sm">Comunidade exclusiva no Discord</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Check className="text-[#00D2FF] w-5 h-5" />
                            <span className="text-gray-200 text-sm">Templates de Contratos & Propostas</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Check className="text-[#00D2FF] w-5 h-5" />
                            <span className="text-gray-200 text-sm">Certificado de Conclusão</span>
                        </li>
                    </ul>

                    <button className="w-full h-14 rounded-lg bg-gradient-to-r from-[#6C5CE7] to-[#00D2FF] text-white font-bold text-lg shadow-[0_4px_20px_rgba(108,92,231,0.4)] hover:shadow-[0_4px_30px_rgba(0,210,255,0.4)] hover:scale-[1.02] transition-all duration-200">
                        Garantir Acesso Completo
                    </button>

                    <p className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-1">
                        <Lock size={12} />
                        Pagamento 100% seguro via Stripe
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Pricing;

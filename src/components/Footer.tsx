

const Footer: React.FC = () => {
    return (
        <footer className="bg-[#0A0A0F] pt-24 pb-12 border-t border-white/5">
            {/* Bottom CTA */}
            <div className="max-w-4xl mx-auto px-6 text-center mb-24">
                <h2 className="font-[Clash_Display] text-4xl md:text-5xl font-bold text-white mb-6">
                    Pronto para se tornar um <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6C5CE7] to-[#00D2FF]">Engenheiro de IA?</span>
                </h2>
                <p className="text-gray-400 mb-10 text-lg">
                    O mercado não espera. E a melhor oportunidade de posicionamento é agora.
                </p>
                <a
                    href="#pricing"
                    className="inline-flex h-14 px-10 items-center justify-center rounded-lg bg-white text-[#0A0A0F] font-bold text-lg hover:bg-gray-100 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                >
                    GARANTIR MINHA VAGA
                </a>
            </div>

            {/* Links */}
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 opacity-60">
                <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-gradient-to-br from-[#6C5CE7] to-[#00D2FF]"></span>
                    <span className="font-display font-medium text-white">Luminous Tech</span>
                </div>

                <div className="flex gap-8 text-sm text-gray-400">
                    <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
                    <a href="#" className="hover:text-white transition-colors">Privacidade</a>
                    <a href="#" className="hover:text-white transition-colors">Contato</a>
                </div>

                <div className="text-xs text-gray-600">
                    © 2024 Luminous Tech. Todos os direitos reservados.
                </div>
            </div>
        </footer>
    );
};

export default Footer;

import CodeWindow from './CodeWindow';

const Hero: React.FC = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-[#0A0A0F]">
            {/* Background Ambient Glows */}
            <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#6C5CE7]/20 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#00D2FF]/10 rounded-full blur-[100px] translate-y-1/3 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column: Text Content */}
                    <div className="flex flex-col items-start text-left">
                        {/* Status Badge */}
                        <div className="mb-8 animate-fade-in-up">
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#6C5CE7]/30 bg-[#6C5CE7]/10 text-[#6C5CE7] font-mono text-xs tracking-wider">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6C5CE7] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6C5CE7]"></span>
                                </span>
                                TURMA_02 :: ABERTA
                            </span>
                        </div>

                        {/* Headline */}
                        <h1 className="font-[Clash_Display] font-semibold text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight mb-6 text-white text-left">
                            Domine a Engenharia de <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#6C5CE7] to-[#00D2FF]">
                                IA & Automação
                            </span>
                        </h1>

                        <p className="text-gray-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-light text-left">
                            Deixe de ser apenas um usuário de ChatGPT. Construa agentes autônomos, integre APIs e crie sistemas que valem 6 dígitos.
                        </p>

                        {/* CTA Group */}
                        <div className="flex flex-col sm:flex-row items-center gap-4 mb-12 w-full sm:w-auto">
                            <a
                                href="#pricing"
                                className="h-14 px-8 flex items-center justify-center rounded-lg bg-white text-[#0A0A0F] font-bold text-base hover:bg-gray-100 transition-colors w-full sm:w-auto"
                            >
                                Começar Agora
                            </a>

                            <a
                                href="#curriculum"
                                className="h-14 px-8 flex items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white font-medium text-base hover:bg-white/10 transition-colors backdrop-blur-sm w-full sm:w-auto"
                            >
                                Ver Grade Curricular
                            </a>
                        </div>

                        {/* Social Proof / Trust (Optional/Placeholder) */}
                        <div className="flex items-center gap-4 text-sm text-gray-500 font-mono">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full bg-gray-800 border-2 border-[#0A0A0F] flex items-center justify-center text-xs text-white">
                                        {i}
                                    </div>
                                ))}
                            </div>
                            <span>+4.000 Engenheiros formados</span>
                        </div>
                    </div>

                    {/* Right Column: Code Window */}
                    <div className="relative w-full h-full flex justify-center lg:justify-end">
                        <div className="relative w-full max-w-lg lg:max-w-xl perspective-1000">
                            {/* Decoration behind code window */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#6C5CE7]/20 to-[#00D2FF]/20 blur-2xl transform rotate-6 rounded-2xl"></div>
                            <div className="transform transition-transform hover:scale-[1.02] duration-500">
                                <CodeWindow />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

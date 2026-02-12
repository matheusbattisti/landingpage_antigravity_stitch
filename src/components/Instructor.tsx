import { Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

const Instructor: React.FC = () => {
    return (
        <section className="py-24 bg-[#0A0A0F] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    {/* Image Side (Placeholder for now, using a gradient or generic avatar if needed, 
                    but structure allows for the specific image from the screenshot) */}
                    <div className="w-full md:w-1/2 relative">
                        <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-surface relative group">
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] to-transparent opacity-60"></div>
                            {/* Placeholder for Matheus Battisti Image */}
                            <div className="w-full h-full bg-[#1A1A2E] flex items-center justify-center text-gray-500">
                                [FOTO MENTOR]
                            </div>

                            <div className="absolute bottom-6 left-6 z-10">
                                <h3 className="text-2xl font-bold text-white">Matheus Battisti</h3>
                                <p className="text-[#6C5CE7]">Fundador da Luminous Tech</p>
                            </div>
                        </div>
                    </div>

                    {/* Content Side */}
                    <div className="w-full md:w-1/2">
                        <h2 className="font-[Clash_Display] text-4xl font-semibold text-white mb-6">
                            Quem é seu mentor?
                        </h2>
                        <p className="text-gray-400 text-lg leading-relaxed mb-8">
                            Ex-Tech Lead em unicórnios do Vale do Silício. Ensinando programação e Engenharia de IA desde 2018. A missão mudou: transformar programadores em criadores de sistemas autônomos. Você vai aprender com quem aplica isso no campo de batalha todos os dias.
                        </p>

                        <div className="flex gap-6 mb-12">
                            <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-[#6C5CE7]/20 hover:text-[#6C5CE7] transition-colors text-gray-400"><Instagram size={20} /></a>
                            <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-[#6C5CE7]/20 hover:text-[#6C5CE7] transition-colors text-gray-400"><Twitter size={20} /></a>
                            <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-[#6C5CE7]/20 hover:text-[#6C5CE7] transition-colors text-gray-400"><Youtube size={20} /></a>
                            <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-[#6C5CE7]/20 hover:text-[#6C5CE7] transition-colors text-gray-400"><Linkedin size={20} /></a>
                        </div>

                        <div className="grid grid-cols-4 gap-8 border-t border-white/10 pt-8">
                            <div>
                                <div className="font-[Clash_Display] text-3xl font-bold text-white mb-1">10+</div>
                                <div className="text-xs text-gray-500 uppercase tracking-wider">Anos Exp</div>
                            </div>
                            <div>
                                <div className="font-[Clash_Display] text-3xl font-bold text-white mb-1">40k+</div>
                                <div className="text-xs text-gray-500 uppercase tracking-wider">Alunos</div>
                            </div>
                            <div>
                                <div className="font-[Clash_Display] text-3xl font-bold text-white mb-1">10+</div>
                                <div className="text-xs text-gray-500 uppercase tracking-wider">Cursos</div>
                            </div>
                            <div>
                                <div className="font-[Clash_Display] text-3xl font-bold text-white mb-1">4.9</div>
                                <div className="text-xs text-gray-500 uppercase tracking-wider">Nota Média</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Instructor;

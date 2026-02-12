import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0F]/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="relative w-10 h-10 flex items-center justify-center bg-gradient-to-br from-[#6C5CE7] to-[#00D2FF] rounded-lg shadow-[0_0_15px_rgba(108,92,231,0.3)] group-hover:shadow-[0_0_25px_rgba(108,92,231,0.5)] transition-all duration-300">
                            <span className="font-[Clash_Display] font-bold text-white text-lg">LT</span>
                        </div>
                        <span className="font-[Clash_Display] font-medium text-xl text-white tracking-wide group-hover:text-white/90 transition-colors">
                            Luminous Tech
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="flex items-center gap-8">
                            <a href="#stack" className="text-sm font-medium text-gray-400 hover:text-white transition-colors uppercase tracking-wider font-body">Stack</a>
                            <a href="#curriculum" className="text-sm font-medium text-gray-400 hover:text-white transition-colors uppercase tracking-wider font-body">Grade</a>
                            <a href="#pricing" className="text-sm font-medium text-gray-400 hover:text-white transition-colors uppercase tracking-wider font-body">Investimento</a>

                            {/* Student Area Button */}
                            <a
                                href="#student-area"
                                className="relative px-6 py-2.5 rounded-lg overflow-hidden group bg-white/5 border border-white/10 hover:border-[#6C5CE7]/50 hover:bg-[#6C5CE7]/10 transition-all duration-300"
                            >
                                <span className="relative z-10 text-sm font-bold text-white group-hover:text-[#6C5CE7] transition-colors font-body">Área do Aluno</span>
                            </a>
                        </div>
                    </div>

                    {/* Mobile Toggle */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 text-gray-400 hover:text-white transition-colors"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-[#0A0A0F] border-b border-white/5 absolute w-full left-0 top-20 animate-fade-in-up">
                    <div className="px-6 py-8 space-y-4">
                        <a href="#stack" className="block text-gray-400 hover:text-white text-lg font-medium" onClick={() => setIsOpen(false)}>Stack</a>
                        <a href="#curriculum" className="block text-gray-400 hover:text-white text-lg font-medium" onClick={() => setIsOpen(false)}>Grade</a>
                        <a href="#pricing" className="block text-gray-400 hover:text-white text-lg font-medium" onClick={() => setIsOpen(false)}>Investimento</a>
                        <a href="#student-area" className="block w-full text-center bg-white/5 border border-white/10 text-white py-3 rounded-lg font-bold mt-6" onClick={() => setIsOpen(false)}>
                            Área do Aluno
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

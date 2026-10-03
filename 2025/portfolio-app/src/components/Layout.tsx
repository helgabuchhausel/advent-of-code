import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Terminal, Code2, Github, User, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../lib/utils';

const Layout = () => {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const NavLink = ({ to, icon, label, onClick }: { to: string; icon: React.ReactNode; label: string; onClick?: () => void }) => {
        const isActive = location.pathname === to;
        return (
            <Link
                to={to}
                onClick={onClick}
                className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300",
                    isActive
                        ? "bg-primary/20 text-primary shadow-[0_0_15px_rgba(99,102,241,0.3)]"
                        : "text-textMuted hover:text-text hover:bg-surfaceHighlight"
                )}
            >
                {icon}
                <span className="font-medium">{label}</span>
            </Link>
        );
    };

    return (
        <div className="min-h-screen flex flex-col bg-background font-sans text-text overflow-hidden relative">
            {/* Ambient Background Effects */}
            <div className="fixed top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none animate-blob" />
            <div className="fixed bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none animate-blob animation-delay-2000" />

            {/* Navigation */}
            <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-lg shadow-lg">
                                <Code2 className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-text to-textMuted">
                                DevPortfolio
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center gap-2">
                        <NavLink to="/" icon={<Terminal className="w-4 h-4" />} label="Solutions" />
                        <NavLink to="/about" icon={<User className="w-4 h-4" />} label="About" />
                    </div>

                    <div className="flex items-center gap-4">
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hidden md:block p-2 text-textMuted hover:text-text transition-colors">
                            <Github className="w-5 h-5" />
                        </a>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2 text-textMuted hover:text-text"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden border-b border-border/50 bg-background/95 backdrop-blur-xl overflow-hidden"
                        >
                            <div className="p-4 flex flex-col gap-2">
                                <NavLink
                                    to="/"
                                    icon={<Terminal className="w-4 h-4" />}
                                    label="Solutions"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                />
                                <NavLink
                                    to="/about"
                                    icon={<User className="w-4 h-4" />}
                                    label="About"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                />
                                <div className="h-px bg-white/5 my-2" />
                                <a
                                    href="https://github.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2 text-textMuted hover:text-text hover:bg-surfaceHighlight rounded-lg transition-colors"
                                >
                                    <Github className="w-4 h-4" />
                                    <span className="font-medium">GitHub</span>
                                </a>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Main Content */}
            <main className="flex-1 container mx-auto px-6 py-8 relative z-10 w-full max-w-7xl">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="border-t border-border/50 py-8 bg-surface/30 backdrop-blur-sm">
                <div className="container mx-auto px-6 text-center text-textMuted text-sm">
                    <p>© 2025 Data Science Portfolio. Built with React & Vite.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;

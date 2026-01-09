import React from 'react';
import { Link } from 'react-router-dom';

interface LayoutProps {
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-background text-white font-sans">
            <header className="fixed top-0 left-0 right-0 bg-surface/80 backdrop-blur-md border-b border-white/10 z-50">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <span className="text-2xl">♠️</span>
                        <h1 className="text-xl font-bold text-primary tracking-wider">POKER DOJO</h1>
                    </Link>
                    <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-300">
                        <Link to="/rules" className="hover:text-primary transition-colors">基本ルール</Link>
                        <Link to="/hands" className="hover:text-primary transition-colors">役の強さ</Link>
                        <Link to="/actions" className="hover:text-primary transition-colors">アクション</Link>
                        <Link to="/strategy" className="hover:text-primary transition-colors">戦略</Link>
                    </nav>
                </div>
            </header>

            <main className="pt-20 pb-12 px-4 max-w-7xl mx-auto">
                {children}
            </main>

            <footer className="border-t border-white/10 py-8 text-center text-gray-500 text-sm">
                <p>© 2026 Poker Dojo. Zero to Hero.</p>
            </footer>
        </div>
    );
};

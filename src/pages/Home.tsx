import React from 'react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
    return (
        <div className="space-y-12">
            {/* Hero Section */}
            <section className="text-center py-20 space-y-6">
                <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-200 to-primary animate-pulse">
                    Poker Dojo
                </h1>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                    テキサスホールデムの「ど素人」から「勝てるプレイヤー」へ。<br />
                    ルール、戦略、マナーを最短でマスターしよう。
                </p>
                <div className="flex justify-center gap-4 pt-8">
                    <Link to="/rules" className="bg-primary text-black font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-colors shadow-lg shadow-primary/20">
                        今すぐ始める
                    </Link>
                </div>
            </section>

            {/* Features Grid */}
            <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { title: '基本ルール', desc: 'ゲームの流れを完全理解', link: '/rules', icon: '📖' },
                    { title: '役の強さ', desc: '勝てる手を見極める', link: '/hands', icon: '🏆' },
                    { title: 'アクション', desc: 'ベット、レイズの使い分け', link: '/actions', icon: '⚡' },
                    { title: '基本戦略', desc: '脱・初心者のための戦術', link: '/strategy', icon: '🧠' },
                ].map((feature) => (
                    <Link key={feature.title} to={feature.link} className="bg-surface p-6 rounded-xl border border-gray-800 hover:border-primary/50 hover:-translate-y-1 transition-all group">
                        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
                        <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                        <p className="text-gray-400 text-sm">{feature.desc}</p>
                    </Link>
                ))}
            </section>
        </div>
    );
};

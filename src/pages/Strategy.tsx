import React from 'react';
import { Card } from '../components/Card';

export const Strategy: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-16">
            <div className="text-center py-12">
                <h2 className="text-4xl font-bold text-primary mb-4">初心者のための基本戦略</h2>
                <p className="text-gray-300 max-w-2xl mx-auto">
                    ポーカーは運の要素もありますが、実力が大きく影響するゲームです。<br />
                    まずはこの3つの基本を徹底しましょう。
                </p>
            </div>

            {/* 1. Starting Hands */}
            <section className="bg-surface p-8 rounded-xl border border-gray-800">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="bg-primary text-black w-8 h-8 rounded-full flex items-center justify-center text-lg">1</span>
                    参加する手を選ぶ (Starting Hands)
                </h3>
                <p className="text-gray-300 mb-8 leading-relaxed">
                    配られた2枚のカードが弱ければ、無理に勝負せずすぐに降りる（フォールド）のが賢明です。<br />
                    初心者は以下の「プレミアムハンド」が来た時だけ参加するようにしましょう。
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="flex flex-col items-center gap-2">
                        <div className="flex gap-1">
                            <Card suit="spades" rank="A" className="scale-75" />
                            <Card suit="hearts" rank="A" className="scale-75" />
                        </div>
                        <span className="font-bold text-white">AA (最強)</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <div className="flex gap-1">
                            <Card suit="spades" rank="K" className="scale-75" />
                            <Card suit="diamonds" rank="K" className="scale-75" />
                        </div>
                        <span className="font-bold text-white">KK</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <div className="flex gap-1">
                            <Card suit="hearts" rank="Q" className="scale-75" />
                            <Card suit="clubs" rank="Q" className="scale-75" />
                        </div>
                        <span className="font-bold text-white">QQ</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <div className="flex gap-1">
                            <Card suit="spades" rank="A" className="scale-75" />
                            <Card suit="hearts" rank="K" className="scale-75" />
                        </div>
                        <span className="font-bold text-white">AK</span>
                    </div>
                </div>
                <div className="mt-6 bg-red-900/20 border border-red-900/50 p-4 rounded-lg text-red-200 text-sm">
                    ⚠️ <strong>注意:</strong> Aと2、Kと7のようなバラバラのカードは、たとえ絵札でも非常に弱いです。迷わずフォールドしましょう。
                </div>
            </section>

            {/* 2. Position */}
            <section className="bg-surface p-8 rounded-xl border border-gray-800">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="bg-primary text-black w-8 h-8 rounded-full flex items-center justify-center text-lg">2</span>
                    ポジションを意識する
                </h3>
                <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1 space-y-4">
                        <p className="text-gray-300 leading-relaxed">
                            ポーカーでは「後出し」が圧倒的に有利です。<br />
                            相手のアクションを見てから自分の行動を決められるからです。
                        </p>
                        <ul className="space-y-2 text-gray-400">
                            <li className="flex items-center gap-2">
                                <span className="text-green-500">✅</span>
                                <span><strong>ボタン (BTN):</strong> 最後にアクションできる最強のポジション。</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-red-500">❌</span>
                                <span><strong>アンダーザガン (UTG):</strong> 最初にアクションしなければならない不利なポジション。</span>
                            </li>
                        </ul>
                    </div>
                    <div className="w-48 h-48 rounded-full border-4 border-gray-700 relative flex items-center justify-center">
                        <div className="text-gray-600 font-bold">TABLE</div>
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">UTG (不利)</div>
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 bg-green-500 text-black text-xs px-2 py-1 rounded-full font-bold">BTN (有利)</div>
                    </div>
                </div>
            </section>

            {/* 3. Pot Odds */}
            <section className="bg-surface p-8 rounded-xl border border-gray-800">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="bg-primary text-black w-8 h-8 rounded-full flex items-center justify-center text-lg">3</span>
                    無理な勝負はしない
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                    「あと1枚でストレートが完成するのに...」という状況でも、相手のベットが高すぎるなら降りる勇気が必要です。
                </p>
                <div className="bg-black/30 p-6 rounded-lg">
                    <h4 className="font-bold text-primary mb-2">鉄則</h4>
                    <p className="text-white text-lg">
                        「勝てる確率」よりも「支払うコスト」が高いなら、<br />
                        <span className="text-red-500 font-bold text-2xl">フォールド</span> するのが正解です。
                    </p>
                </div>
            </section>

            <div className="text-center pt-8 pb-20">
                <p className="text-xl text-white mb-6">準備はできましたか？</p>
                <a href="https://www.pokerstars.com" target="_blank" rel="noopener noreferrer" className="inline-block bg-gradient-to-r from-primary to-yellow-500 text-black font-bold py-4 px-12 rounded-full hover:scale-105 transition-transform shadow-lg shadow-primary/20">
                    実践で試してみる (外部サイト)
                </a>
                <p className="text-gray-500 text-sm mt-4">※まずは無料のプレイマネーで練習することをお勧めします。</p>
            </div>
        </div>
    );
};

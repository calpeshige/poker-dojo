import React, { useState } from 'react';
import { Card } from './Card';

const steps = [
    {
        title: '1. ブラインド (Blinds)',
        desc: 'ゲーム開始前に、強制的にチップを賭ける人が2人います。',
        detail: 'SB (スモールブラインド) と BB (ビッグブラインド) です。これにより場にチップが生まれ、争奪戦が始まります。',
        cards: [],
        community: [],
    },
    {
        title: '2. プリフロップ (Pre-flop)',
        desc: '各プレイヤーに手札が2枚配られます。',
        detail: 'この2枚だけで勝負するか、降りるか(フォールド)を決めます。最初のベットラウンドです。',
        cards: [
            { suit: 'spades', rank: 'A' },
            { suit: 'hearts', rank: 'K' },
        ],
        community: [],
    },
    {
        title: '3. フロップ (Flop)',
        desc: '場に共通カードが3枚開かれます。',
        detail: '手札2枚 + 場の3枚 = 計5枚で役を作ります。ここで大きく状況が変わります。2回目のベットラウンド。',
        cards: [
            { suit: 'spades', rank: 'A' },
            { suit: 'hearts', rank: 'K' },
        ],
        community: [
            { suit: 'clubs', rank: 'A' },
            { suit: 'diamonds', rank: 'J' },
            { suit: 'spades', rank: '2' },
        ],
    },
    {
        title: '4. ターン (Turn)',
        desc: '場に4枚目のカードが開かれます。',
        detail: '役が確定しつつあります。3回目のベットラウンド。ベット額が倍になることもあります。',
        cards: [
            { suit: 'spades', rank: 'A' },
            { suit: 'hearts', rank: 'K' },
        ],
        community: [
            { suit: 'clubs', rank: 'A' },
            { suit: 'diamonds', rank: 'J' },
            { suit: 'spades', rank: '2' },
            { suit: 'hearts', rank: '5' },
        ],
    },
    {
        title: '5. リバー (River)',
        desc: '最後の5枚目のカードが開かれます。',
        detail: '全ての情報が出揃いました。最後のベットラウンドです。ここでブラフするか、強い役でバリューを取るか。',
        cards: [
            { suit: 'spades', rank: 'A' },
            { suit: 'hearts', rank: 'K' },
        ],
        community: [
            { suit: 'clubs', rank: 'A' },
            { suit: 'diamonds', rank: 'J' },
            { suit: 'spades', rank: '2' },
            { suit: 'hearts', rank: '5' },
            { suit: 'clubs', rank: 'K' },
        ],
    },
    {
        title: '6. ショウダウン (Showdown)',
        desc: '残ったプレイヤーが手札を公開し、勝敗を決めます。',
        detail: '一番強い役を持っている人がチップを総取りします。',
        cards: [
            { suit: 'spades', rank: 'A' },
            { suit: 'hearts', rank: 'K' },
        ],
        community: [
            { suit: 'clubs', rank: 'A' },
            { suit: 'diamonds', rank: 'J' },
            { suit: 'spades', rank: '2' },
            { suit: 'hearts', rank: '5' },
            { suit: 'clubs', rank: 'K' },
        ],
        winner: true,
    },
];

export const GameFlow: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(0);

    return (
        <div className="max-w-4xl mx-auto p-4">
            <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-primary mb-2">ゲームの流れ</h2>
                <p className="text-gray-400">ポーカーの1ハンドは、4つのベットラウンドで構成されています。</p>
            </div>

            <div className="bg-surface rounded-xl border border-gray-800 p-6 md:p-12 shadow-2xl">
                {/* Progress Bar */}
                <div className="flex justify-between mb-12 relative">
                    <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-800 -z-10 transform -translate-y-1/2"></div>
                    <div
                        className="absolute top-1/2 left-0 h-1 bg-primary -z-10 transform -translate-y-1/2 transition-all duration-500"
                        style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                    ></div>
                    {steps.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentStep(index)}
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${index <= currentStep ? 'bg-primary text-black scale-110' : 'bg-gray-800 text-gray-500'
                                }`}
                        >
                            {index + 1}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-white">{steps[currentStep].title}</h3>
                        <p className="text-lg text-gray-300">{steps[currentStep].desc}</p>
                        <p className="text-gray-400 text-sm bg-black/30 p-4 rounded-lg border-l-4 border-primary">
                            {steps[currentStep].detail}
                        </p>

                        <div className="flex gap-4 pt-4">
                            <button
                                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                                disabled={currentStep === 0}
                                className="px-6 py-2 rounded-full border border-gray-600 text-gray-300 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                前へ
                            </button>
                            <button
                                onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                                disabled={currentStep === steps.length - 1}
                                className="px-6 py-2 rounded-full bg-primary text-black font-bold hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                次へ
                            </button>
                        </div>
                    </div>

                    {/* Table Visualization */}
                    <div className="relative aspect-video bg-green-900/20 rounded-full border-4 border-green-900/50 flex items-center justify-center p-8">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-green-800/20 text-6xl font-bold select-none">POKER</div>
                        </div>

                        {/* Community Cards */}
                        <div className="flex gap-2 mb-12">
                            {steps[currentStep].community.map((card, i) => (
                                // @ts-ignore
                                <Card key={i} suit={card.suit} rank={card.rank} className="transform scale-75 md:scale-100" />
                            ))}
                            {Array(5 - steps[currentStep].community.length).fill(0).map((_, i) => (
                                <div key={`placeholder-${i}`} className="w-12 h-16 md:w-16 md:h-24 rounded-lg border-2 border-dashed border-white/10 bg-black/10"></div>
                            ))}
                        </div>

                        {/* Player Hand */}
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/3 flex gap-2">
                            {steps[currentStep].cards.length > 0 ? (
                                steps[currentStep].cards.map((card, i) => (
                                    // @ts-ignore
                                    <Card key={i} suit={card.suit} rank={card.rank} className="shadow-2xl" />
                                ))
                            ) : (
                                // Show card backs if no cards yet (Blinds step)
                                steps[currentStep].title.includes('ブラインド') ? null : (
                                    <>
                                        <Card suit="spades" rank="A" hidden />
                                        <Card suit="spades" rank="A" hidden />
                                    </>
                                )
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

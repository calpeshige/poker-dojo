import React from 'react';
import { Card } from './Card';
import type { Suit, Rank } from './Card';

interface HandExample {
    name: string;
    japaneseName: string;
    description: string;
    cards: { suit: Suit; rank: Rank }[];
    strength: number; // 10 = Royal Flush, 1 = High Card
}

const hands: HandExample[] = [
    {
        name: 'Royal Flush',
        japaneseName: 'ロイヤルフラッシュ',
        description: '同じスートのA, K, Q, J, 10。最強の役。',
        cards: [
            { suit: 'spades', rank: 'T' },
            { suit: 'spades', rank: 'J' },
            { suit: 'spades', rank: 'Q' },
            { suit: 'spades', rank: 'K' },
            { suit: 'spades', rank: 'A' },
        ],
        strength: 10,
    },
    {
        name: 'Straight Flush',
        japaneseName: 'ストレートフラッシュ',
        description: '同じスートで数字が連続する5枚。',
        cards: [
            { suit: 'hearts', rank: '5' },
            { suit: 'hearts', rank: '6' },
            { suit: 'hearts', rank: '7' },
            { suit: 'hearts', rank: '8' },
            { suit: 'hearts', rank: '9' },
        ],
        strength: 9,
    },
    {
        name: 'Four of a Kind',
        japaneseName: 'フォーカード (クアッズ)',
        description: '同じ数字のカードが4枚。',
        cards: [
            { suit: 'diamonds', rank: '8' },
            { suit: 'clubs', rank: '8' },
            { suit: 'hearts', rank: '8' },
            { suit: 'spades', rank: '8' },
            { suit: 'clubs', rank: 'K' },
        ],
        strength: 8,
    },
    {
        name: 'Full House',
        japaneseName: 'フルハウス',
        description: 'スリーカードとワンペアの組み合わせ。',
        cards: [
            { suit: 'hearts', rank: 'K' },
            { suit: 'diamonds', rank: 'K' },
            { suit: 'spades', rank: 'K' },
            { suit: 'clubs', rank: '4' },
            { suit: 'hearts', rank: '4' },
        ],
        strength: 7,
    },
    {
        name: 'Flush',
        japaneseName: 'フラッシュ',
        description: '同じスートのカードが5枚。数字は不連続でOK。',
        cards: [
            { suit: 'diamonds', rank: '2' },
            { suit: 'diamonds', rank: '5' },
            { suit: 'diamonds', rank: '9' },
            { suit: 'diamonds', rank: 'J' },
            { suit: 'diamonds', rank: 'A' },
        ],
        strength: 6,
    },
    {
        name: 'Straight',
        japaneseName: 'ストレート',
        description: 'スートに関係なく、数字が連続する5枚。',
        cards: [
            { suit: 'clubs', rank: '3' },
            { suit: 'hearts', rank: '4' },
            { suit: 'spades', rank: '5' },
            { suit: 'diamonds', rank: '6' },
            { suit: 'hearts', rank: '7' },
        ],
        strength: 5,
    },
    {
        name: 'Three of a Kind',
        japaneseName: 'スリーカード (セット/トリップス)',
        description: '同じ数字のカードが3枚。',
        cards: [
            { suit: 'spades', rank: 'Q' },
            { suit: 'hearts', rank: 'Q' },
            { suit: 'clubs', rank: 'Q' },
            { suit: 'diamonds', rank: '5' },
            { suit: 'spades', rank: '9' },
        ],
        strength: 4,
    },
    {
        name: 'Two Pair',
        japaneseName: 'ツーペア',
        description: 'ワンペアが2組。',
        cards: [
            { suit: 'hearts', rank: 'J' },
            { suit: 'diamonds', rank: 'J' },
            { suit: 'clubs', rank: '8' },
            { suit: 'spades', rank: '8' },
            { suit: 'hearts', rank: '2' },
        ],
        strength: 3,
    },
    {
        name: 'One Pair',
        japaneseName: 'ワンペア',
        description: '同じ数字のカードが2枚。',
        cards: [
            { suit: 'spades', rank: 'A' },
            { suit: 'clubs', rank: 'A' },
            { suit: 'hearts', rank: 'K' },
            { suit: 'diamonds', rank: '9' },
            { suit: 'clubs', rank: '4' },
        ],
        strength: 2,
    },
    {
        name: 'High Card',
        japaneseName: 'ハイカード (ブタ)',
        description: '役が何もない状態。一番強いカードで勝負。',
        cards: [
            { suit: 'hearts', rank: 'A' },
            { suit: 'spades', rank: 'Q' },
            { suit: 'diamonds', rank: '9' },
            { suit: 'clubs', rank: '5' },
            { suit: 'hearts', rank: '2' },
        ],
        strength: 1,
    },
];

export const HandRanking: React.FC = () => {
    return (
        <div className="space-y-8 p-4">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-primary mb-2">役の強さ (Hand Rankings)</h2>
                <p className="text-gray-400">上から順に強い役です。同じ役同士なら数字が強い方が勝ち！</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 max-w-4xl mx-auto">
                {hands.map((hand) => (
                    <div key={hand.name} className="bg-surface p-6 rounded-xl border border-gray-800 hover:border-primary/50 transition-colors">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="text-center md:text-left min-w-[200px]">
                                <h3 className="text-xl font-bold text-white">{hand.japaneseName}</h3>
                                <p className="text-sm text-primary font-semibold">{hand.name}</p>
                                <p className="text-sm text-gray-400 mt-1">{hand.description}</p>
                            </div>

                            <div className="flex gap-2 justify-center">
                                {hand.cards.map((card, index) => (
                                    <div key={index} className="transform hover:-translate-y-2 transition-transform duration-300">
                                        <Card suit={card.suit} rank={card.rank} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

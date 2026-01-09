import React from 'react';

export type Suit = 'spades' | 'hearts' | 'diamonds' | 'clubs';
export type Rank = '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'T' | 'J' | 'Q' | 'K' | 'A';

interface CardProps {
    suit: Suit;
    rank: Rank;
    hidden?: boolean;
    className?: string;
}

const suitSymbols: Record<Suit, string> = {
    spades: '♠',
    hearts: '♥',
    diamonds: '♦',
    clubs: '♣',
};

const fourColorSuits: Record<Suit, string> = {
    spades: 'text-gray-200',
    hearts: 'text-red-500',
    diamonds: 'text-blue-400',
    clubs: 'text-green-500',
};

export const Card: React.FC<CardProps> = ({ suit, rank, hidden = false, className = '' }) => {
    if (hidden) {
        return (
            <div className={`w-16 h-24 rounded-lg bg-gradient-to-br from-red-900 to-red-700 border-2 border-red-800 shadow-lg flex items-center justify-center ${className}`}>
                <div className="w-12 h-20 border border-red-600/30 rounded flex items-center justify-center">
                    <span className="text-2xl text-red-900/50">♠</span>
                </div>
            </div>
        );
    }

    return (
        <div className={`w-16 h-24 rounded-lg bg-white shadow-xl border border-gray-200 flex flex-col items-center justify-between p-1 relative overflow-hidden ${className}`}>
            <div className={`text-lg font-bold self-start ${fourColorSuits[suit]}`}>
                {rank}
            </div>
            <div className={`text-4xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${fourColorSuits[suit]}`}>
                {suitSymbols[suit]}
            </div>
            <div className={`text-lg font-bold self-end transform rotate-180 ${fourColorSuits[suit]}`}>
                {rank}
            </div>
        </div>
    );
};

import React from 'react';
import { GameFlow } from '../components/GameFlow';

export const Rules: React.FC = () => {
    return (
        <div className="space-y-12">
            <div className="text-center py-12">
                <h2 className="text-4xl font-bold text-primary mb-4">基本ルール</h2>
                <p className="text-gray-300 max-w-2xl mx-auto">
                    テキサスホールデムは、手札2枚と場の5枚、計7枚の中から最強の5枚を作るゲームです。<br />
                    まずはゲームの進行を覚えましょう。
                </p>
            </div>

            <GameFlow />
        </div>
    );
};

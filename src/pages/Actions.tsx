import React from 'react';

const actions = [
    {
        name: 'Check',
        japanese: 'チェック',
        desc: 'チップを賭けずにパスすること。',
        detail: '誰もベットしていない時に使えます。「様子見」のアクションです。',
        icon: '👀',
        color: 'text-gray-300',
    },
    {
        name: 'Bet',
        japanese: 'ベット',
        desc: 'チップを賭けること。',
        detail: '誰も賭けていない状態で、最初にチップを出すこと。強い役を持っている時や、相手を降ろしたい時に使います。',
        icon: '💰',
        color: 'text-primary',
    },
    {
        name: 'Call',
        japanese: 'コール',
        desc: '相手の賭け額と同額を出すこと。',
        detail: '相手のベットを受けて勝負を続けること。「ついていく」アクションです。',
        icon: '🤝',
        color: 'text-blue-400',
    },
    {
        name: 'Raise',
        japanese: 'レイズ',
        desc: '相手の賭け額をさらに上乗せすること。',
        detail: '相手のベットに対して、さらに倍以上の額を賭け返すこと。非常に強い意思表示です。',
        icon: '🔥',
        color: 'text-red-500',
    },
    {
        name: 'Fold',
        japanese: 'フォールド',
        desc: '勝負を降りること。',
        detail: 'カードを捨てて、そのゲームから降ります。賭けたチップは戻ってきませんが、これ以上の損もしません。',
        icon: '🏳️',
        color: 'text-gray-500',
    },
    {
        name: 'All-in',
        japanese: 'オールイン',
        desc: '手持ちのチップ全てを賭けること。',
        detail: '最強のアクション。負ければ全てを失いますが、勝てば大きく稼げます。',
        icon: '💎',
        color: 'text-purple-400',
    },
];

export const Actions: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center py-12">
                <h2 className="text-4xl font-bold text-primary mb-4">アクション</h2>
                <p className="text-gray-300 max-w-2xl mx-auto">
                    ポーカーでは、自分の番が来たらこれらのアクションから1つを選びます。<br />
                    状況に合わせて適切なアクションを選ぶことが勝利への鍵です。
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {actions.map((action) => (
                    <div key={action.name} className="bg-surface p-8 rounded-xl border border-gray-800 hover:border-primary/30 transition-all hover:-translate-y-1">
                        <div className="flex items-start gap-4">
                            <div className="text-4xl bg-black/30 p-4 rounded-lg">{action.icon}</div>
                            <div>
                                <h3 className={`text-2xl font-bold mb-1 ${action.color}`}>
                                    {action.japanese} <span className="text-sm opacity-50 ml-2">{action.name}</span>
                                </h3>
                                <p className="text-white font-medium mb-2">{action.desc}</p>
                                <p className="text-gray-400 text-sm leading-relaxed">{action.detail}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

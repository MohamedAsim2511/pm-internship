'use client';

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface MatchScoreChartProps {
    score: number;
}

export default function MatchScoreChart({ score }: MatchScoreChartProps) {
    const data = [
        { name: 'Score', value: score },
        { name: 'Remaining', value: 100 - score },
    ];

    const color = score >= 80 ? '#22C55E' : score >= 60 ? '#F59E0B' : '#EF4444';

    return (
        <div className="relative w-24 h-24">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        innerRadius={30}
                        outerRadius={42}
                        startAngle={90}
                        endAngle={-270}
                        dataKey="value"
                        stroke="none"
                    >
                        <Cell fill={color} />
                        <Cell fill="#F3F4F6" />
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold" style={{ color }}>
                    {score}%
                </span>
            </div>
        </div>
    );
}

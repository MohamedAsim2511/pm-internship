'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Circle } from 'lucide-react';

interface ProgressTrackerProps {
    totalItems: number;
    completedItems: number;
}

export default function ProgressTracker({ totalItems, completedItems }: ProgressTrackerProps) {
    const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <h4 className="font-semibold text-[#0A1628] mb-3">Your Progress</h4>

            {/* Progress bar */}
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-3">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-[#FF9933] to-[#FFB366]"
                />
            </div>

            <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-gray-500">
                    {completedItems > 0 ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                        <Circle className="w-4 h-4 text-gray-300" />
                    )}
                    <span>
                        {completedItems} of {totalItems} resources completed
                    </span>
                </div>
                <span className="font-bold text-[#FF9933]">{percentage}%</span>
            </div>
        </div>
    );
}

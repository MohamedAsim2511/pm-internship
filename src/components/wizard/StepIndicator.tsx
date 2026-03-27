'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface StepIndicatorProps {
    currentStep: number;
    totalSteps: number;
    labels: string[];
}

export default function StepIndicator({ currentStep, totalSteps, labels }: StepIndicatorProps) {
    return (
        <div className="w-full max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-between">
                {Array.from({ length: totalSteps }, (_, i) => {
                    const step = i + 1;
                    const isCompleted = step < currentStep;
                    const isActive = step === currentStep;

                    return (
                        <div key={step} className="flex-1 flex flex-col items-center relative">
                            {/* Connector line */}
                            {i > 0 && (
                                <div
                                    className={`absolute top-5 right-1/2 w-full h-0.5 -translate-y-1/2 transition-colors duration-500 ${isCompleted || isActive ? 'bg-[#FF9933]' : 'bg-gray-200'
                                        }`}
                                />
                            )}

                            {/* Circle */}
                            <motion.div
                                initial={false}
                                animate={{
                                    scale: isActive ? 1.15 : 1,
                                    backgroundColor: isCompleted
                                        ? '#FF9933'
                                        : isActive
                                            ? '#FF9933'
                                            : '#E5E7EB',
                                }}
                                transition={{ duration: 0.3 }}
                                className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-md"
                            >
                                {isCompleted ? (
                                    <Check className="w-5 h-5 text-white" />
                                ) : (
                                    <span className={isActive ? 'text-white' : 'text-gray-400'}>{step}</span>
                                )}
                            </motion.div>

                            {/* Label */}
                            <span
                                className={`mt-2 text-xs font-medium text-center transition-colors ${isActive ? 'text-[#FF9933]' : isCompleted ? 'text-[#0A1628]' : 'text-gray-400'
                                    }`}
                            >
                                {labels[i]}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

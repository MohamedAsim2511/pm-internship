'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, FileSearch, Target, MapIcon, CheckCircle, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store/useAppStore';
import toast from 'react-hot-toast';

const MESSAGES = [
    { icon: FileSearch, text: 'Reading your resume...', color: '#FF9933' },
    { icon: Brain, text: 'Analyzing your skills and experience...', color: '#3B82F6' },
    { icon: Target, text: 'Matching with PM Internship sectors...', color: '#22C55E' },
    { icon: MapIcon, text: 'Identifying skill gaps...', color: '#8B5CF6' },
    { icon: CheckCircle, text: 'Generating your personalized roadmap...', color: '#EC4899' },
];

export default function Step4_Analyzing() {
    const router = useRouter();
    const { step1, step2, step3, setAnalysisResult, setIsAnalyzing } = useAppStore();
    const [msgIndex, setMsgIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const hasStarted = useRef(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setMsgIndex((prev) => (prev < MESSAGES.length - 1 ? prev + 1 : prev));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 95) return prev;
                return prev + Math.random() * 8;
            });
        }, 500);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (hasStarted.current) return;
        hasStarted.current = true;
        setIsAnalyzing(true);

        const analyze = async () => {
            try {
                const response = await fetch('/api/analyze', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        resumeText: step2.resumeText,
                        profile: {
                            name: step1.name,
                            cgpa: step1.cgpa,
                            branch: step1.branch,
                            college: step1.college,
                            location: step1.city,
                            state: step1.state,
                            year: step1.year,
                            locPref: step1.locPref,
                            sectors: step3.sectors,
                            skills: step3.skills,
                            interests: step3.interests,
                        },
                    }),
                });

                if (!response.ok) {
                    const err = await response.json().catch(() => ({ error: 'Analysis failed' }));
                    throw new Error(err.error || 'Analysis failed');
                }

                const result = await response.json();
                setAnalysisResult(result);
                setProgress(100);

                setTimeout(() => {
                    toast.success('Analysis complete!');
                    router.push('/results');
                }, 800);
            } catch (err) {
                const message = err instanceof Error ? err.message : 'Analysis failed';
                toast.error(message);
                setIsAnalyzing(false);
            }
        };

        analyze();
    }, [step1, step2, step3, setAnalysisResult, setIsAnalyzing, router]);

    const CurrentIcon = MESSAGES[msgIndex].icon;

    return (
        <div className="max-w-lg mx-auto text-center py-16">
            {/* Animated circle */}
            <div className="relative w-40 h-40 mx-auto mb-10">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="54" fill="none" stroke="#E5E7EB" strokeWidth="8" />
                    <motion.circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="none"
                        stroke="#FF9933"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={339.3}
                        initial={{ strokeDashoffset: 339.3 }}
                        animate={{ strokeDashoffset: 339.3 - (339.3 * progress) / 100 }}
                        transition={{ duration: 0.5 }}
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        key={msgIndex}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <CurrentIcon className="w-12 h-12" style={{ color: MESSAGES[msgIndex].color }} />
                    </motion.div>
                </div>
            </div>

            {/* Progress */}
            <motion.p className="text-3xl font-bold text-[#0A1628] mb-2">
                {Math.round(progress)}%
            </motion.p>

            {/* Message */}
            <AnimatePresence mode="wait">
                <motion.p
                    key={msgIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="text-gray-500 text-lg mb-8"
                >
                    {MESSAGES[msgIndex].text}
                </motion.p>
            </AnimatePresence>

            {/* Dots */}
            <div className="flex justify-center gap-2">
                {MESSAGES.map((_, i) => (
                    <motion.div
                        key={i}
                        className={`w-2 h-2 rounded-full ${i <= msgIndex ? 'bg-[#FF9933]' : 'bg-gray-200'
                            }`}
                        animate={{ scale: i === msgIndex ? 1.3 : 1 }}
                        transition={{ duration: 0.3 }}
                    />
                ))}
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-gray-400 text-sm">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>This may take 15–30 seconds</span>
            </div>
        </div>
    );
}

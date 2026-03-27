'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Trophy, Sparkles } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/landing/Footer';
import ProfileSummaryCard from '@/components/results/ProfileSummaryCard';
import RecommendationCard from '@/components/results/RecommendationCard';
import SkillGapSection from '@/components/results/SkillGapSection';
import SkillRadarChart from '@/components/results/SkillRadarChart';
import ApplyButton from '@/components/results/ApplyButton';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function ResultsPage() {
    const router = useRouter();
    const { analysisResult, step1, step3 } = useAppStore();

    useEffect(() => {
        if (!analysisResult) {
            // Try to redirect if no results
            const timer = setTimeout(() => {
                if (!analysisResult) {
                    router.push('/apply');
                }
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [analysisResult, router]);

    if (!analysisResult) {
        return (
            <>
                <Navbar />
                <main className="flex-1 bg-[#F4F6F9] min-h-screen">
                    <LoadingSpinner message="Loading your results..." />
                </main>
            </>
        );
    }

    const allRequiredSkills = Array.from(
        new Set(analysisResult.recommendations.flatMap((r) => r.requiredSkills))
    );

    return (
        <>
            <Navbar />
            <main className="flex-1 bg-[#F4F6F9] min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center mb-10"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-200 mb-4">
                            <Sparkles className="w-4 h-4 text-green-600" />
                            <span className="text-green-700 text-sm font-medium">Analysis Complete</span>
                        </div>
                        <h1
                            className="text-3xl sm:text-4xl font-bold text-[#0A1628] mb-2"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            Your PM Internship Matches
                        </h1>
                        <p className="text-gray-500">
                            Based on your profile, here are your top sector recommendations
                        </p>
                    </motion.div>

                    <div className="grid lg:grid-cols-[300px_1fr] gap-8">
                        {/* Sidebar */}
                        <div className="space-y-6">
                            <ProfileSummaryCard
                                name={step1.name || 'Student'}
                                college={step1.college || 'Not specified'}
                                branch={step1.branch || 'Not specified'}
                                cgpa={step1.cgpa || 0}
                                location={step1.city || 'Not specified'}
                                state={step1.state || ''}
                                year={step1.year || ''}
                                skills={step3.skills || []}
                            />

                            {/* Strengths */}
                            {analysisResult.strengths.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                    className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5"
                                >
                                    <h3 className="text-lg font-bold text-[#0A1628] mb-3 flex items-center gap-2">
                                        <Trophy className="w-5 h-5 text-[#FF9933]" />
                                        Your Strengths
                                    </h3>
                                    <ul className="space-y-2">
                                        {analysisResult.strengths.map((s, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                                <span className="text-green-500 mt-0.5">✓</span>
                                                {s}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            )}

                            <ApplyButton />
                        </div>

                        {/* Main content */}
                        <div className="space-y-6">
                            {/* Recommendations */}
                            {analysisResult.recommendations.map((rec, i) => (
                                <RecommendationCard key={`${rec.sector}-${i}`} rec={rec} index={i} />
                            ))}

                            {/* Skill Gap */}
                            <SkillGapSection missingSkills={analysisResult.missingSkills} />

                            {/* Radar Chart */}
                            <SkillRadarChart
                                userSkills={step3.skills || []}
                                requiredSkills={allRequiredSkills}
                            />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}

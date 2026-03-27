'use client';

import { useEffect, useState, useCallback, use } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Clock, BookOpen } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { skillResources } from '@/lib/skillResources';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/landing/Footer';
import RoadmapTimeline from '@/components/roadmap/RoadmapTimeline';
import ProgressTracker from '@/components/roadmap/ProgressTracker';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import toast from 'react-hot-toast';
import type { RoadmapWeek } from '@/types';

export default function RoadmapPage({ params }: { params: Promise<{ skill: string }> }) {
    const { skill: rawSkill } = use(params);
    const skillName = decodeURIComponent(rawSkill);
    const router = useRouter();
    const { analysisResult } = useAppStore();
    const [completedUrls, setCompletedUrls] = useState<Set<string>>(new Set());

    // Get roadmap data from analysis result or generate from skill resources
    const roadmapData = analysisResult?.roadmap?.[skillName];
    const resource = skillResources[skillName];

    // Build weeks data
    const weeks: RoadmapWeek[] = roadmapData?.weeks || (resource
        ? [
            {
                week: 1,
                topic: `Introduction to ${skillName}`,
                resources: [
                    {
                        title: resource.title || `Learn ${skillName}`,
                        platform: resource.platform,
                        url: resource.url,
                        hours: 8,
                    },
                ],
            },
            {
                week: 2,
                topic: `${skillName} Fundamentals & Core Concepts`,
                resources: [
                    {
                        title: `${skillName} — Intermediate Concepts`,
                        platform: resource.platform,
                        url: resource.url,
                        hours: 10,
                    },
                ],
            },
            {
                week: 3,
                topic: `Hands-on Practice with ${skillName}`,
                resources: [
                    {
                        title: `${skillName} — Practice Projects`,
                        platform: 'HackerRank',
                        url: 'https://www.hackerrank.com/',
                        hours: 10,
                    },
                ],
            },
            {
                week: 4,
                topic: `${skillName} — Build a Mini Project`,
                resources: [
                    {
                        title: `${skillName} — Capstone Project`,
                        platform: 'GitHub',
                        url: 'https://github.com/',
                        hours: 12,
                    },
                ],
            },
        ]
        : [
            {
                week: 1,
                topic: `Getting Started with ${skillName}`,
                resources: [
                    {
                        title: `Search: "${skillName} tutorial for beginners"`,
                        platform: 'YouTube',
                        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(skillName)}+tutorial+for+beginners`,
                        hours: 6,
                    },
                ],
            },
            {
                week: 2,
                topic: `Deep Dive into ${skillName}`,
                resources: [
                    {
                        title: `${skillName} on Coursera`,
                        platform: 'Coursera',
                        url: `https://www.coursera.org/search?query=${encodeURIComponent(skillName)}`,
                        hours: 8,
                    },
                ],
            },
        ]);

    const totalResources = weeks.reduce((sum, w) => sum + w.resources.length, 0);
    const totalHours = weeks.reduce((sum, w) => sum + w.resources.reduce((s, r) => s + r.hours, 0), 0);

    const handleToggle = useCallback(async (courseUrl: string, platform: string) => {
        setCompletedUrls((prev) => {
            const next = new Set(prev);
            if (next.has(courseUrl)) {
                next.delete(courseUrl);
            } else {
                next.add(courseUrl);
            }
            return next;
        });

        try {
            await fetch('/api/progress', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    skillName,
                    courseUrl,
                    platform,
                    completed: !completedUrls.has(courseUrl),
                }),
            });
        } catch {
            // Progress saving is best-effort
        }
    }, [skillName, completedUrls]);

    // Load progress on mount
    useEffect(() => {
        const loadProgress = async () => {
            try {
                const res = await fetch(`/api/progress?skillName=${encodeURIComponent(skillName)}`);
                if (res.ok) {
                    const data = await res.json();
                    const urls = new Set<string>(
                        data
                            .filter((p: { completed: boolean }) => p.completed)
                            .map((p: { courseUrl: string }) => p.courseUrl)
                    );
                    setCompletedUrls(urls);
                }
            } catch {
                // Progress loading is best-effort
            }
        };
        loadProgress();
    }, [skillName]);

    if (!skillName) {
        return <LoadingSpinner />;
    }

    return (
        <>
            <Navbar />
            <main className="flex-1 bg-[#F4F6F9] min-h-screen">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    {/* Back button */}
                    <Button
                        variant="ghost"
                        onClick={() => router.push('/results')}
                        className="mb-6 gap-2"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Results
                    </Button>

                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mb-8"
                    >
                        <h1
                            className="text-3xl sm:text-4xl font-bold text-[#0A1628] mb-3"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            <BookOpen className="w-8 h-8 text-[#FF9933] inline mr-2" />
                            {skillName} Learning Roadmap
                        </h1>
                        <div className="flex flex-wrap items-center gap-3">
                            <Badge variant="default">{weeks.length} Weeks</Badge>
                            <Badge variant="outline" className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                ~{totalHours} Hours Total
                            </Badge>
                            {resource && (
                                <Badge
                                    variant={
                                        resource.difficulty === 'Beginner'
                                            ? 'success'
                                            : resource.difficulty === 'Intermediate'
                                                ? 'warning'
                                                : 'error'
                                    }
                                >
                                    {resource.difficulty}
                                </Badge>
                            )}
                        </div>
                    </motion.div>

                    {/* Progress Tracker */}
                    <div className="mb-8">
                        <ProgressTracker
                            totalItems={totalResources}
                            completedItems={completedUrls.size}
                        />
                    </div>

                    {/* Timeline */}
                    <RoadmapTimeline
                        weeks={weeks}
                        skillName={skillName}
                        completedUrls={completedUrls}
                        onToggle={handleToggle}
                    />

                    {/* Estimated time */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-8 p-6 bg-gradient-to-r from-[#0A1628] to-[#1A2E4A] rounded-2xl text-center"
                    >
                        <p className="text-white text-lg font-medium">
                            ⏱️ Estimated time to be job-ready in <strong>{skillName}</strong>:{' '}
                            <span className="text-[#FF9933] font-bold">{weeks.length} weeks ({totalHours} hours)</span>
                        </p>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </>
    );
}

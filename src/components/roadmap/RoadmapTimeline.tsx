'use client';

import { motion } from 'framer-motion';
import { BookOpen, Clock } from 'lucide-react';
import type { RoadmapWeek } from '@/types';
import CourseCard from './CourseCard';

interface RoadmapTimelineProps {
    weeks: RoadmapWeek[];
    skillName: string;
    completedUrls: Set<string>;
    onToggle: (courseUrl: string, platform: string) => void;
}

export default function RoadmapTimeline({ weeks, skillName, completedUrls, onToggle }: RoadmapTimelineProps) {
    return (
        <div className="space-y-6">
            {weeks.map((week, i) => (
                <motion.div
                    key={week.week}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="relative"
                >
                    {/* Timeline line */}
                    {i < weeks.length - 1 && (
                        <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-gradient-to-b from-[#FF9933] to-gray-200" />
                    )}

                    <div className="flex gap-4">
                        {/* Week badge */}
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-[#FF9933] to-[#FFB366] flex items-center justify-center shadow-lg z-10">
                            <span className="text-white text-sm font-bold">W{week.week}</span>
                        </div>

                        {/* Content */}
                        <div className="flex-1 pb-6">
                            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                                <div className="flex items-start justify-between mb-3">
                                    <h4 className="font-semibold text-[#0A1628] text-lg flex items-center gap-2">
                                        <BookOpen className="w-5 h-5 text-[#FF9933]" />
                                        {week.topic}
                                    </h4>
                                    <span className="flex items-center gap-1 text-xs text-gray-400">
                                        <Clock className="w-3 h-3" />
                                        {week.resources.reduce((sum, r) => sum + r.hours, 0)}h
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    {week.resources.map((resource) => (
                                        <CourseCard
                                            key={resource.url}
                                            resource={resource}
                                            skillName={skillName}
                                            completed={completedUrls.has(resource.url)}
                                            onToggle={onToggle}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}

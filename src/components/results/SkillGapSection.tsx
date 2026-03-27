'use client';

import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface SkillGapSectionProps {
    missingSkills: string[];
}

export default function SkillGapSection({ missingSkills }: SkillGapSectionProps) {
    if (missingSkills.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6"
        >
            <h3 className="text-lg font-bold text-[#0A1628] mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                Skills to Develop
            </h3>
            <p className="text-gray-500 text-sm mb-4">
                These skills appeared across your recommendations. Click any skill to see a personalized learning roadmap.
            </p>
            <div className="flex flex-wrap gap-2">
                {missingSkills.map((skill) => (
                    <Link key={skill} href={`/roadmap/${encodeURIComponent(skill)}`}>
                        <Button variant="outline" size="sm" className="rounded-full">
                            {skill} →
                        </Button>
                    </Link>
                ))}
            </div>
        </motion.div>
    );
}

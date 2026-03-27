'use client';

import { motion } from 'framer-motion';
import { User, GraduationCap, MapPin, Star, Wrench } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ProfileSummaryCardProps {
    name: string;
    college: string;
    branch: string;
    cgpa: number;
    location: string;
    state: string;
    year: string;
    skills: string[];
}

export default function ProfileSummaryCard({
    name, college, branch, cgpa, location, state, year, skills,
}: ProfileSummaryCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
        >
            {/* Header */}
            <div className="bg-gradient-to-br from-[#0A1628] to-[#1A2E4A] p-6 text-white">
                <div className="w-16 h-16 rounded-full bg-[#FF9933]/20 flex items-center justify-center mb-4 mx-auto">
                    <User className="w-8 h-8 text-[#FF9933]" />
                </div>
                <h3 className="text-lg font-bold text-center">{name}</h3>
                <p className="text-gray-300 text-sm text-center mt-1">{year}</p>
            </div>

            <div className="p-5 space-y-4">
                <div className="flex items-start gap-3">
                    <GraduationCap className="w-4 h-4 text-[#FF9933] mt-0.5 flex-shrink-0" />
                    <div>
                        <p className="text-sm font-medium text-[#0A1628]">{college}</p>
                        <p className="text-xs text-gray-400">{branch}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <Star className="w-4 h-4 text-[#FF9933] flex-shrink-0" />
                    <div>
                        <p className="text-sm font-medium text-[#0A1628]">CGPA: {cgpa}/10</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-[#FF9933] flex-shrink-0" />
                    <p className="text-sm text-gray-600">{location}, {state}</p>
                </div>

                {skills.length > 0 && (
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Wrench className="w-4 h-4 text-[#FF9933]" />
                            <p className="text-sm font-medium text-[#0A1628]">Skills</p>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {skills.slice(0, 8).map((skill) => (
                                <Badge key={skill} variant="default">{skill}</Badge>
                            ))}
                            {skills.length > 8 && (
                                <Badge variant="outline">+{skills.length - 8} more</Badge>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
}

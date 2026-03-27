'use client';

import { motion } from 'framer-motion';
import {
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Radar,
    ResponsiveContainer,
    Legend,
} from 'recharts';

interface SkillRadarChartProps {
    userSkills: string[];
    requiredSkills: string[];
}

export default function SkillRadarChart({ userSkills, requiredSkills }: SkillRadarChartProps) {
    // Combine all unique skills
    const allSkills = Array.from(new Set([...userSkills, ...requiredSkills])).slice(0, 8);

    const data = allSkills.map((skill) => ({
        skill,
        you: userSkills.includes(skill) ? 90 : 20,
        required: requiredSkills.includes(skill) ? 85 : 30,
    }));

    if (data.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6"
        >
            <h3 className="text-lg font-bold text-[#0A1628] mb-4">Your Skills vs Required</h3>
            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
                        <PolarGrid stroke="#E5E7EB" />
                        <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: '#6B7280' }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar
                            name="Your Skills"
                            dataKey="you"
                            stroke="#FF9933"
                            fill="#FF9933"
                            fillOpacity={0.3}
                            strokeWidth={2}
                        />
                        <Radar
                            name="Required"
                            dataKey="required"
                            stroke="#3B82F6"
                            fill="#3B82F6"
                            fillOpacity={0.15}
                            strokeWidth={2}
                        />
                        <Legend />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}

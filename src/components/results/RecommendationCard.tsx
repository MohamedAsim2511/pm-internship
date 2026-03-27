'use client';

import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, ExternalLink, Map } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Recommendation } from '@/types';
import MatchScoreChart from './MatchScoreChart';

interface RecommendationCardProps {
    rec: Recommendation;
    index: number;
}

export default function RecommendationCard({ rec, index }: RecommendationCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden"
        >
            <div className="p-6">
                <div className="flex flex-col sm:flex-row gap-6">
                    {/* Match score chart */}
                    <div className="flex-shrink-0 flex justify-center">
                        <MatchScoreChart score={rec.matchScore} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                            <div>
                                <h3 className="text-lg font-bold text-[#0A1628]">{rec.sector}</h3>
                                <p className="text-sm text-[#FF9933] font-medium">{rec.roleType}</p>
                            </div>
                            <Badge
                                variant={rec.matchScore >= 80 ? 'success' : rec.matchScore >= 60 ? 'warning' : 'error'}
                            >
                                {rec.matchScore}% Match
                            </Badge>
                        </div>

                        {/* Why Fit */}
                        <div className="mt-4">
                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                                Why You&apos;re a Good Fit
                            </p>
                            <ul className="space-y-1.5">
                                {rec.whyFit.map((reason, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                        {reason}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Missing Skills */}
                        {rec.missingSkills.length > 0 && (
                            <div className="mt-4">
                                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                                    Skills to Develop
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {rec.missingSkills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-50 text-red-600 border border-red-200 text-xs font-medium"
                                        >
                                            <AlertTriangle className="w-3 h-3" />
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="mt-5 flex flex-wrap gap-3">
                            <a
                                href="https://www.pminternship.mca.gov.in/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button size="sm" className="gap-1">
                                    Apply Now
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </Button>
                            </a>
                            {rec.missingSkills.map((skill) => (
                                <Link key={skill} href={`/roadmap/${encodeURIComponent(skill)}`}>
                                    <Button variant="outline" size="sm" className="gap-1">
                                        <Map className="w-3.5 h-3.5" />
                                        {skill} Roadmap
                                    </Button>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

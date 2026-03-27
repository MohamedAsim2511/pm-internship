'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0A1628] via-[#1A2E4A] to-[#0A1628] min-h-[90vh] flex items-center">
            {/* Animated background elements */}
            <div className="absolute inset-0">
                <div className="absolute top-20 left-10 w-72 h-72 bg-[#FF9933]/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FF9933]/5 rounded-full blur-3xl animate-pulse delay-1000" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF9933]/5 rounded-full blur-3xl" />
                {/* Grid pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
                        backgroundSize: '60px 60px',
                    }}
                />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF9933]/10 border border-[#FF9933]/20 mb-8"
                    >
                        <Sparkles className="w-4 h-4 text-[#FF9933]" />
                        <span className="text-[#FF9933] text-sm font-medium">
                            AI-Powered Career Guidance for PM Internship Scheme
                        </span>
                    </motion.div>

                    {/* Main heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Find Your Perfect{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9933] to-[#FFB366]">
                            PM Internship
                        </span>{' '}
                        with AI
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
                    >
                        Upload your resume, tell us about yourself, and our AI analyzes your profile to match
                        you with the best sectors under India&apos;s Prime Minister Internship Scheme — with
                        personalized skill roadmaps.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link href="/apply">
                            <Button size="lg" className="text-lg px-10 py-6 rounded-xl shadow-2xl shadow-[#FF9933]/20 hover:shadow-[#FF9933]/40 transition-all group">
                                Analyze My Profile
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link href="/about">
                            <Button variant="outline" size="lg" className="text-lg px-10 py-6 rounded-xl border-white/20 text-white hover:bg-white/10 hover:text-white">
                                Learn More
                            </Button>
                        </Link>
                    </motion.div>

                    {/* Trust badges */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="flex flex-wrap items-center justify-center gap-6 mt-12 text-gray-500 text-sm"
                    >
                        <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4 text-green-400" />
                            <span>100% Free & Secure</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Zap className="w-4 h-4 text-[#FF9933]" />
                            <span>AI-Powered Analysis</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-blue-400" />
                            <span>Personalized Roadmaps</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

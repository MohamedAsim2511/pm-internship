'use client';

import { motion } from 'framer-motion';
import { FileUp, Brain, Target } from 'lucide-react';

const steps = [
    {
        icon: FileUp,
        title: 'Upload Your Resume',
        description: 'Drop your PDF resume and fill in your academic profile, skills, and sector preferences.',
        color: '#FF9933',
    },
    {
        icon: Brain,
        title: 'AI Analyzes Your Profile',
        description: 'Our AI engine reads your resume, evaluates your strengths, and identifies skill gaps against PM Internship requirements.',
        color: '#22C55E',
    },
    {
        icon: Target,
        title: 'Get Matched & Start Learning',
        description: 'Receive top sector recommendations with match scores, plus a week-by-week learning roadmap to fill any gaps.',
        color: '#3B82F6',
    },
];

export default function HowItWorks() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2
                        className="text-3xl sm:text-4xl font-bold text-[#0A1628] mb-4"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        How It Works
                    </h2>
                    <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                        Three simple steps to find your ideal internship match
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                            className="relative text-center group"
                        >
                            {/* Connector line */}
                            {i < steps.length - 1 && (
                                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-gray-200 to-gray-100" />
                            )}

                            {/* Icon */}
                            <div
                                className="w-24 h-24 mx-auto rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 shadow-lg"
                                style={{ backgroundColor: `${step.color}15` }}
                            >
                                <step.icon className="w-10 h-10" style={{ color: step.color }} />
                            </div>

                            {/* Step number */}
                            <div
                                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-white text-sm font-bold mb-4"
                                style={{ backgroundColor: step.color }}
                            >
                                {i + 1}
                            </div>

                            <h3 className="text-xl font-semibold text-[#0A1628] mb-3">{step.title}</h3>
                            <p className="text-gray-500 leading-relaxed">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

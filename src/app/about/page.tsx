'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Shield, Brain, Target, Info, Lock } from 'lucide-react';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/landing/Footer';

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <main className="flex-1 bg-[#F4F6F9] min-h-screen">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1
                            className="text-3xl sm:text-4xl font-bold text-[#0A1628] mb-8"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            About PM Internship AI Advisor
                        </h1>

                        {/* What is this */}
                        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 mb-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-[#FF9933]/10 flex items-center justify-center">
                                    <Brain className="w-5 h-5 text-[#FF9933]" />
                                </div>
                                <h2 className="text-xl font-bold text-[#0A1628]">What is this platform?</h2>
                            </div>
                            <p className="text-gray-600 leading-relaxed">
                                PM Internship AI Advisor is an AI-powered platform that helps Indian students
                                discover the best internship sectors under the Prime Minister Internship Scheme. By
                                analyzing your resume, academic profile, skills, and interests, our AI engine
                                provides personalized sector recommendations and skill development roadmaps to help
                                you become a stronger candidate.
                            </p>
                        </div>

                        {/* What is PM Internship Scheme */}
                        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 mb-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                    <Target className="w-5 h-5 text-blue-600" />
                                </div>
                                <h2 className="text-xl font-bold text-[#0A1628]">
                                    What is the PM Internship Scheme?
                                </h2>
                            </div>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                The Prime Minister Internship Scheme is a Government of India initiative aimed at
                                providing 12-month internship opportunities to Indian youth aged 21–24 in India&apos;s
                                top 500+ companies across 14 diverse sectors. Interns receive a monthly stipend of
                                ₹5,000.
                            </p>
                            <a
                                href="https://www.pminternship.mca.gov.in/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-[#FF9933] hover:underline font-medium"
                            >
                                Visit Official Portal
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        </div>

                        {/* Disclaimer */}
                        <div className="bg-amber-50 rounded-2xl border border-amber-200 p-8 mb-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                                    <Info className="w-5 h-5 text-amber-600" />
                                </div>
                                <h2 className="text-xl font-bold text-amber-800">Disclaimer</h2>
                            </div>
                            <p className="text-amber-700 leading-relaxed">
                                This is an independent, AI-assisted tool created for educational purposes. It is{' '}
                                <strong>not affiliated with</strong>, endorsed by, or part of the Government of
                                India or the Ministry of Corporate Affairs. The recommendations are AI-generated
                                suggestions and should not be treated as official career advice. Always refer to the{' '}
                                <a
                                    href="https://www.pminternship.mca.gov.in/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-amber-900 underline font-medium"
                                >
                                    official portal
                                </a>{' '}
                                for accurate and up-to-date information.
                            </p>
                        </div>

                        {/* Privacy */}
                        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 mb-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                                    <Lock className="w-5 h-5 text-green-600" />
                                </div>
                                <h2 className="text-xl font-bold text-[#0A1628]">How We Use Your Data</h2>
                            </div>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start gap-2">
                                    <Shield className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                                    Your resume text is used only for AI analysis and is stored securely in our database.
                                </li>
                                <li className="flex items-start gap-2">
                                    <Shield className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                                    Profile information is used to generate personalized recommendations.
                                </li>
                                <li className="flex items-start gap-2">
                                    <Shield className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                                    We do not share your data with third parties.
                                </li>
                                <li className="flex items-start gap-2">
                                    <Shield className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                                    Passwords are hashed using bcrypt and never stored in plain text.
                                </li>
                                <li className="flex items-start gap-2">
                                    <Shield className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                                    You can request deletion of your data at any time.
                                </li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </>
    );
}

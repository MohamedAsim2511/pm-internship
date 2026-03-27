'use client';

import Link from 'next/link';
import { ExternalLink, Sparkles } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#0A1628] border-t border-white/10 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF9933] to-[#FFB366] flex items-center justify-center">
                                <Sparkles className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-white font-bold text-lg">
                                PM <span className="text-[#FF9933]">Advisor</span>
                            </span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            AI-powered internship recommendation platform for India&apos;s Prime Minister
                            Internship Scheme. Not an official government portal.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/apply" className="text-gray-400 hover:text-[#FF9933] text-sm transition-colors">
                                    Analyze My Profile
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="text-gray-400 hover:text-[#FF9933] text-sm transition-colors">
                                    About this Platform
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="https://www.pminternship.mca.gov.in/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-[#FF9933] text-sm transition-colors inline-flex items-center gap-1"
                                >
                                    Official PM Internship Portal
                                    <ExternalLink className="w-3 h-3" />
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Disclaimer */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Disclaimer</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            This is an independent AI-assisted tool and is not affiliated with or endorsed by the
                            Government of India. For official information, visit{' '}
                            <a
                                href="https://www.pminternship.mca.gov.in/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#FF9933] hover:underline"
                            >
                                pminternship.mca.gov.in
                            </a>
                            .
                        </p>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-8 pt-8 text-center">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} PM Internship AI Advisor. Built with ❤️ for Indian students.
                    </p>
                </div>
            </div>
        </footer>
    );
}

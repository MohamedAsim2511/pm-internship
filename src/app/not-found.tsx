'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0A1628] via-[#1A2E4A] to-[#0A1628] flex items-center justify-center px-4">
            <div className="absolute top-20 left-10 w-72 h-72 bg-[#FF9933]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FF9933]/5 rounded-full blur-3xl" />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center relative z-10"
            >
                <motion.h1
                    className="text-8xl sm:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FF9933] to-[#FFB366] mb-4"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                >
                    404
                </motion.h1>
                <h2 className="text-2xl font-bold text-white mb-3">Page Not Found</h2>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                    Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/">
                        <Button size="lg" className="gap-2">
                            <Home className="w-4 h-4" />
                            Go Home
                        </Button>
                    </Link>
                    <Link href="/apply">
                        <Button variant="outline" size="lg" className="gap-2 border-white/20 text-white hover:bg-white/10 hover:text-white">
                            <ArrowLeft className="w-4 h-4" />
                            Analyze Profile
                        </Button>
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}

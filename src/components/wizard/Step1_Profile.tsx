'use client';

import { useAppStore } from '@/store/useAppStore';
import { INDIAN_STATES } from '@/lib/pmSectors';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';
import { User, GraduationCap, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year', 'Graduated'];
const LOC_PREFS = ['on-site', 'remote', 'hybrid'];

export default function Step1_Profile() {
    const { step1, setStep1, setCurrentStep } = useAppStore();

    const handleNext = () => {
        if (!step1.name.trim()) return toast.error('Please enter your full name');
        if (!step1.college.trim()) return toast.error('Please enter your college name');
        if (!step1.branch.trim()) return toast.error('Please enter your branch/stream');
        if (step1.cgpa <= 0 || step1.cgpa > 10) return toast.error('CGPA must be between 0.1 and 10');
        if (!step1.city.trim()) return toast.error('Please enter your city');
        if (!step1.state) return toast.error('Please select your state');
        if (!step1.year) return toast.error('Please select your year of study');
        setCurrentStep(2);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="max-w-2xl mx-auto"
        >
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#0A1628] flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    <User className="w-6 h-6 text-[#FF9933]" />
                    Personal Profile
                </h2>
                <p className="text-gray-500 mt-1">Tell us about yourself so we can find the best match.</p>
            </div>

            <div className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                    <Input
                        placeholder="e.g. Priya Sharma"
                        value={step1.name}
                        onChange={(e) => setStep1({ name: e.target.value })}
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            <GraduationCap className="w-4 h-4 inline mr-1" />
                            College Name *
                        </label>
                        <Input
                            placeholder="e.g. IIT Delhi"
                            value={step1.college}
                            onChange={(e) => setStep1({ college: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Branch / Stream *</label>
                        <Input
                            placeholder="e.g. Computer Science"
                            value={step1.branch}
                            onChange={(e) => setStep1({ branch: e.target.value })}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">CGPA (0–10) *</label>
                        <Input
                            type="number"
                            step="0.1"
                            min="0"
                            max="10"
                            placeholder="e.g. 8.5"
                            value={step1.cgpa || ''}
                            onChange={(e) => setStep1({ cgpa: parseFloat(e.target.value) || 0 })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Year of Study *</label>
                        <select
                            value={step1.year}
                            onChange={(e) => setStep1({ year: e.target.value })}
                            className="flex h-11 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 focus:border-[#FF9933] focus:outline-none focus:ring-2 focus:ring-[#FF9933]/20 transition-all duration-200"
                        >
                            <option value="">Select year</option>
                            {YEARS.map((y) => (
                                <option key={y} value={y}>{y}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            <MapPin className="w-4 h-4 inline mr-1" />
                            City *
                        </label>
                        <Input
                            placeholder="e.g. New Delhi"
                            value={step1.city}
                            onChange={(e) => setStep1({ city: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">State *</label>
                        <select
                            value={step1.state}
                            onChange={(e) => setStep1({ state: e.target.value })}
                            className="flex h-11 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 focus:border-[#FF9933] focus:outline-none focus:ring-2 focus:ring-[#FF9933]/20 transition-all duration-200"
                        >
                            <option value="">Select state</option>
                            {INDIAN_STATES.map((s) => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Location Preference *</label>
                    <div className="flex gap-3">
                        {LOC_PREFS.map((lp) => (
                            <button
                                key={lp}
                                onClick={() => setStep1({ locPref: lp })}
                                className={`flex-1 py-3 px-4 rounded-lg border-2 text-sm font-medium capitalize transition-all duration-200 cursor-pointer ${step1.locPref === lp
                                        ? 'border-[#FF9933] bg-[#FF9933]/10 text-[#FF9933]'
                                        : 'border-gray-200 text-gray-500 hover:border-gray-300'
                                    }`}
                            >
                                {lp}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-8 flex justify-end">
                <Button onClick={handleNext} size="lg">
                    Next: Upload Resume →
                </Button>
            </div>
        </motion.div>
    );
}

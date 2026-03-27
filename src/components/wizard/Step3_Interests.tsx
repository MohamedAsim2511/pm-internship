'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Wrench, Link2, Lightbulb, X, Plus } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { PM_INTERNSHIP_SECTORS, COMMON_SKILLS } from '@/lib/pmSectors';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import toast from 'react-hot-toast';

export default function Step3_Interests() {
    const { step3, setStep3, setCurrentStep } = useAppStore();
    const [customSkill, setCustomSkill] = useState('');

    const toggleSector = (sector: string) => {
        const current = step3.sectors;
        if (current.includes(sector)) {
            setStep3({ sectors: current.filter((s) => s !== sector) });
        } else {
            setStep3({ sectors: [...current, sector] });
        }
    };

    const toggleSkill = (skill: string) => {
        const current = step3.skills;
        if (current.includes(skill)) {
            setStep3({ skills: current.filter((s) => s !== skill) });
        } else {
            setStep3({ skills: [...current, skill] });
        }
    };

    const addCustomSkill = () => {
        const skill = customSkill.trim();
        if (!skill) return;
        if (step3.skills.includes(skill)) {
            toast.error('Skill already added');
            return;
        }
        setStep3({ skills: [...step3.skills, skill] });
        setCustomSkill('');
    };

    const handleNext = () => {
        if (step3.sectors.length === 0) {
            toast.error('Please select at least one preferred sector');
            return;
        }
        setCurrentStep(4);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="max-w-3xl mx-auto"
        >
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#0A1628] flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    <Briefcase className="w-6 h-6 text-[#FF9933]" />
                    Interests & Skills
                </h2>
                <p className="text-gray-500 mt-1">Help us understand what excites you.</p>
            </div>

            {/* Sectors */}
            <div className="mb-8">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                    <Briefcase className="w-4 h-4" />
                    Preferred Sectors (select 1 or more) *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {PM_INTERNSHIP_SECTORS.map((sector) => {
                        const selected = step3.sectors.includes(sector);
                        return (
                            <button
                                key={sector}
                                onClick={() => toggleSector(sector)}
                                className={`p-3 rounded-lg border-2 text-xs font-medium text-left transition-all duration-200 cursor-pointer ${selected
                                        ? 'border-[#FF9933] bg-[#FF9933]/10 text-[#FF9933]'
                                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                                    }`}
                            >
                                {sector}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Skills */}
            <div className="mb-8">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                    <Wrench className="w-4 h-4" />
                    Your Current Skills
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                    {COMMON_SKILLS.map((skill) => {
                        const selected = step3.skills.includes(skill);
                        return (
                            <button
                                key={skill}
                                onClick={() => toggleSkill(skill)}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${selected
                                        ? 'bg-[#FF9933] text-white shadow-sm'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                {skill}
                                {selected && <X className="w-3 h-3 inline ml-1" />}
                            </button>
                        );
                    })}
                </div>

                {/* Custom skill */}
                <div className="flex gap-2">
                    <Input
                        placeholder="Add a custom skill..."
                        value={customSkill}
                        onChange={(e) => setCustomSkill(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addCustomSkill()}
                        className="flex-1"
                    />
                    <Button variant="outline" size="icon" onClick={addCustomSkill}>
                        <Plus className="w-4 h-4" />
                    </Button>
                </div>

                {/* Selected skills */}
                {step3.skills.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                        <span className="text-xs text-gray-400 self-center">Selected:</span>
                        {step3.skills.map((skill) => (
                            <span
                                key={skill}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FF9933]/10 text-[#FF9933] text-xs font-medium"
                            >
                                {skill}
                                <button onClick={() => toggleSkill(skill)} className="hover:text-red-500 cursor-pointer">
                                    <X className="w-3 h-3" />
                                </button>
                            </span>
                        ))}
                    </div>
                )}
            </div>

            {/* Interests */}
            <div className="mb-8">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5">
                    <Lightbulb className="w-4 h-4" />
                    What kind of work excites you?
                </label>
                <textarea
                    value={step3.interests}
                    onChange={(e) => setStep3({ interests: e.target.value })}
                    placeholder="e.g. I love working with data, building dashboards, solving real-world problems with technology..."
                    rows={3}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#FF9933] focus:outline-none focus:ring-2 focus:ring-[#FF9933]/20 resize-none transition-all duration-200"
                />
            </div>

            {/* LinkedIn */}
            <div className="mb-8">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5">
                    <Link2 className="w-4 h-4" />
                    LinkedIn URL (optional)
                </label>
                <Input
                    placeholder="https://linkedin.com/in/yourprofile"
                    value={step3.linkedin}
                    onChange={(e) => setStep3({ linkedin: e.target.value })}
                />
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
                <Button variant="ghost" onClick={() => setCurrentStep(2)}>
                    ← Back
                </Button>
                <Button onClick={handleNext} size="lg">
                    Analyze My Profile 🚀
                </Button>
            </div>
        </motion.div>
    );
}

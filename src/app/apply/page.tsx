'use client';

import { AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import Navbar from '@/components/shared/Navbar';
import StepIndicator from '@/components/wizard/StepIndicator';
import Step1_Profile from '@/components/wizard/Step1_Profile';
import Step2_Resume from '@/components/wizard/Step2_Resume';
import Step3_Interests from '@/components/wizard/Step3_Interests';
import Step4_Analyzing from '@/components/wizard/Step4_Analyzing';
import Footer from '@/components/landing/Footer';

const stepLabels = ['Profile', 'Resume', 'Interests', 'Analysis'];

export default function ApplyPage() {
    const currentStep = useAppStore((s) => s.currentStep);

    return (
        <>
            <Navbar />
            <main className="flex-1 bg-[#F4F6F9] min-h-screen">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1
                            className="text-3xl sm:text-4xl font-bold text-[#0A1628] mb-2"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            Analyze Your Profile
                        </h1>
                        <p className="text-gray-500">
                            Complete the steps below — our AI will match you with the best PM Internship sectors.
                        </p>
                    </div>

                    {/* Step Indicator */}
                    <StepIndicator
                        currentStep={currentStep}
                        totalSteps={4}
                        labels={stepLabels}
                    />

                    {/* Step Content */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-10">
                        <AnimatePresence mode="wait">
                            {currentStep === 1 && <Step1_Profile key="step1" />}
                            {currentStep === 2 && <Step2_Resume key="step2" />}
                            {currentStep === 3 && <Step3_Interests key="step3" />}
                            {currentStep === 4 && <Step4_Analyzing key="step4" />}
                        </AnimatePresence>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}

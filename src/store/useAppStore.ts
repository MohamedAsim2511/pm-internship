import { create } from 'zustand';
import type { AppState, Step1Data, Step2Data, Step3Data } from '@/types';

const initialStep1: Step1Data = {
    name: '',
    college: '',
    branch: '',
    cgpa: 0,
    city: '',
    state: '',
    locPref: 'on-site',
    year: '',
};

const initialStep2: Step2Data = {
    resumeText: '',
    fileName: '',
};

const initialStep3: Step3Data = {
    sectors: [],
    skills: [],
    interests: '',
    linkedin: '',
};

export const useAppStore = create<AppState>((set) => ({
    currentStep: 1,
    step1: initialStep1,
    step2: initialStep2,
    step3: initialStep3,
    analysisResult: null,
    isAnalyzing: false,
    analyzeMessage: '',

    setCurrentStep: (step) => set({ currentStep: step }),
    setStep1: (data) => set((s) => ({ step1: { ...s.step1, ...data } })),
    setStep2: (data) => set((s) => ({ step2: { ...s.step2, ...data } })),
    setStep3: (data) => set((s) => ({ step3: { ...s.step3, ...data } })),
    setAnalysisResult: (result) => set({ analysisResult: result }),
    setIsAnalyzing: (v) => set({ isAnalyzing: v }),
    setAnalyzeMessage: (msg) => set({ analyzeMessage: msg }),
    reset: () =>
        set({
            currentStep: 1,
            step1: initialStep1,
            step2: initialStep2,
            step3: initialStep3,
            analysisResult: null,
            isAnalyzing: false,
            analyzeMessage: '',
        }),
}));

// ============================================================
// PM Internship AI Advisor — Type Definitions
// ============================================================

// ── User & Auth ──────────────────────────────────────────────
export interface UserProfile {
    id?: number;
    name: string;
    email: string;
    image?: string;
    cgpa?: number;
    location?: string;
    state?: string;
    branch?: string;
    college?: string;
    year?: string;
    sectors?: string[];
    interests?: string;
    skills?: string[];
    linkedin?: string;
    locPref?: string;
}

// ── Wizard Steps ─────────────────────────────────────────────
export interface Step1Data {
    name: string;
    college: string;
    branch: string;
    cgpa: number;
    city: string;
    state: string;
    locPref: string;
    year: string;
}

export interface Step2Data {
    resumeText: string;
    fileName: string;
}

export interface Step3Data {
    sectors: string[];
    skills: string[];
    interests: string;
    linkedin: string;
}

// ── AI / Analysis ────────────────────────────────────────────
export interface Recommendation {
    sector: string;
    roleType: string;
    matchScore: number;
    whyFit: string[];
    requiredSkills: string[];
    missingSkills: string[];
}

export interface CourseResource {
    title: string;
    platform: string;
    url: string;
    hours: number;
}

export interface RoadmapWeek {
    week: number;
    topic: string;
    resources: CourseResource[];
}

export interface SkillRoadmap {
    weeks: RoadmapWeek[];
    totalWeeks: number;
}

export interface AnalysisResult {
    recommendations: Recommendation[];
    strengths: string[];
    missingSkills: string[];
    roadmap: Record<string, SkillRoadmap>;
}

export interface AnalysisRequest {
    resumeText: string;
    profile: {
        name: string;
        cgpa: number;
        branch: string;
        college: string;
        location: string;
        state: string;
        year: string;
        locPref: string;
        sectors: string[];
        skills: string[];
        interests: string;
    };
}

// ── Progress ─────────────────────────────────────────────────
export interface ProgressEntry {
    id?: number;
    skillName: string;
    courseUrl: string;
    platform?: string;
    completed: boolean;
}

// ── Skill Resources Map ──────────────────────────────────────
export interface SkillResource {
    platform: string;
    url: string;
    duration: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    title?: string;
}

// ── Store ────────────────────────────────────────────────────
export interface AppState {
    currentStep: number;
    step1: Step1Data;
    step2: Step2Data;
    step3: Step3Data;
    analysisResult: AnalysisResult | null;
    isAnalyzing: boolean;
    analyzeMessage: string;

    setCurrentStep: (step: number) => void;
    setStep1: (data: Partial<Step1Data>) => void;
    setStep2: (data: Partial<Step2Data>) => void;
    setStep3: (data: Partial<Step3Data>) => void;
    setAnalysisResult: (result: AnalysisResult | null) => void;
    setIsAnalyzing: (v: boolean) => void;
    setAnalyzeMessage: (msg: string) => void;
    reset: () => void;
}

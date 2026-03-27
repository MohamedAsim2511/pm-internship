'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { FileUp, FileText, CheckCircle, Edit3, Loader2 } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { extractTextFromPDF } from '@/lib/resumeParser';
import { Button } from '@/components/ui/button';
import toast from 'react-hot-toast';

export default function Step2_Resume() {
    const { step2, setStep2, setCurrentStep } = useAppStore();
    const [isParsing, setIsParsing] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const [editMode, setEditMode] = useState(false);

    const onDrop = useCallback(
        async (acceptedFiles: File[]) => {
            const file = acceptedFiles[0];
            if (!file) return;

            if (file.type !== 'application/pdf') {
                toast.error('Please upload a PDF file');
                return;
            }

            if (file.size > 10 * 1024 * 1024) {
                toast.error('File size must be under 10 MB');
                return;
            }

            setIsParsing(true);
            try {
                const text = await extractTextFromPDF(file);
                if (!text.trim()) {
                    toast.error('Could not extract text from PDF. Try a different file or enter text manually.');
                    setStep2({ fileName: file.name, resumeText: '' });
                    setEditMode(true);
                } else {
                    setStep2({ resumeText: text, fileName: file.name });
                    setShowPreview(true);
                    toast.success('Resume parsed successfully!');
                }
            } catch {
                toast.error('Failed to parse PDF. You can enter your resume text manually.');
                setStep2({ fileName: file.name, resumeText: '' });
                setEditMode(true);
            } finally {
                setIsParsing(false);
            }
        },
        [setStep2]
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'application/pdf': ['.pdf'] },
        maxFiles: 1,
        disabled: isParsing,
    });

    const handleNext = () => {
        if (!step2.resumeText.trim()) {
            toast.error('Please upload a resume or enter your resume text');
            return;
        }
        setCurrentStep(3);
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
                    <FileText className="w-6 h-6 text-[#FF9933]" />
                    Upload Resume
                </h2>
                <p className="text-gray-500 mt-1">Upload your PDF resume for AI-powered analysis.</p>
            </div>

            {/* Dropzone */}
            {!showPreview && !editMode && (
                <div
                    {...getRootProps()}
                    className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300 ${isDragActive
                            ? 'border-[#FF9933] bg-[#FF9933]/5'
                            : 'border-gray-300 hover:border-[#FF9933] hover:bg-[#FF9933]/5'
                        }`}
                >
                    <input {...getInputProps()} />
                    {isParsing ? (
                        <div className="flex flex-col items-center gap-4">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                            >
                                <Loader2 className="w-12 h-12 text-[#FF9933]" />
                            </motion.div>
                            <p className="text-gray-600 font-medium">Parsing your resume...</p>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-[#FF9933]/10 flex items-center justify-center">
                                <FileUp className="w-8 h-8 text-[#FF9933]" />
                            </div>
                            <div>
                                <p className="text-gray-700 font-medium text-lg">
                                    {isDragActive ? 'Drop your PDF here' : 'Drag & drop your resume PDF'}
                                </p>
                                <p className="text-gray-400 text-sm mt-1">or click to browse (max 10 MB)</p>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Preview */}
            {showPreview && !editMode && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                >
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-green-50 border border-green-200">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <div className="flex-1">
                            <p className="text-green-800 font-medium text-sm">Resume parsed successfully</p>
                            <p className="text-green-600 text-xs">{step2.fileName}</p>
                        </div>
                    </div>

                    <div className="border rounded-xl p-4 max-h-60 overflow-y-auto bg-gray-50">
                        <p className="text-gray-700 text-sm whitespace-pre-wrap leading-relaxed">
                            {step2.resumeText.slice(0, 2000)}
                            {step2.resumeText.length > 2000 && '...'}
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <Button onClick={handleNext} className="flex-1">
                            ✅ Looks Good
                        </Button>
                        <Button variant="outline" onClick={() => setEditMode(true)} className="flex items-center gap-2">
                            <Edit3 className="w-4 h-4" />
                            Edit Manually
                        </Button>
                    </div>
                </motion.div>
            )}

            {/* Edit mode */}
            {editMode && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                >
                    <textarea
                        value={step2.resumeText}
                        onChange={(e) => setStep2({ resumeText: e.target.value })}
                        placeholder="Paste your resume text here..."
                        rows={12}
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#FF9933] focus:outline-none focus:ring-2 focus:ring-[#FF9933]/20 resize-none transition-all duration-200"
                    />
                    <div className="flex gap-3">
                        <Button onClick={handleNext} className="flex-1">
                            Continue →
                        </Button>
                        <Button
                            variant="ghost"
                            onClick={() => {
                                setEditMode(false);
                                if (step2.resumeText) setShowPreview(true);
                            }}
                        >
                            Cancel
                        </Button>
                    </div>
                </motion.div>
            )}

            {/* Navigation */}
            <div className="mt-8 flex justify-between">
                <Button variant="ghost" onClick={() => setCurrentStep(1)}>
                    ← Back
                </Button>
                {!showPreview && !editMode && (
                    <Button variant="outline" onClick={() => setEditMode(true)}>
                        Enter text manually instead
                    </Button>
                )}
            </div>
        </motion.div>
    );
}

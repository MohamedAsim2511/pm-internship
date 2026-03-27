import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { analyzeProfile, buildAnalysisPrompt } from '@/lib/openrouter';
import prisma from '@/lib/prisma';
import type { AnalysisRequest } from '@/types';

export async function POST(request: Request) {
    try {
        const body = (await request.json()) as AnalysisRequest;

        if (!body.resumeText && !body.profile) {
            return NextResponse.json(
                { error: 'Resume text or profile information is required' },
                { status: 400 }
            );
        }

        // Build the prompt
        const prompt = buildAnalysisPrompt({
            resumeText: body.resumeText || '',
            name: body.profile?.name || 'Student',
            cgpa: body.profile?.cgpa || 0,
            branch: body.profile?.branch || '',
            college: body.profile?.college || '',
            location: body.profile?.location || '',
            state: body.profile?.state || '',
            year: body.profile?.year || '',
            locPref: body.profile?.locPref || '',
            sectors: body.profile?.sectors || [],
            skills: body.profile?.skills || [],
            interests: body.profile?.interests || '',
        });

        // Call OpenRouter AI
        const result = await analyzeProfile(prompt);

        // Save to DB if user is authenticated
        const session = await getServerSession(authOptions);
        if (session?.user?.email) {
            try {
                const user = await prisma.user.findUnique({
                    where: { email: session.user.email },
                });

                if (user) {
                    // Save profile
                    await prisma.profile.upsert({
                        where: { userId: user.id },
                        update: {
                            cgpa: body.profile?.cgpa,
                            location: body.profile?.location,
                            state: body.profile?.state,
                            branch: body.profile?.branch,
                            college: body.profile?.college,
                            year: body.profile?.year,
                            sectors: body.profile?.sectors || [],
                            interests: body.profile?.interests,
                            skills: body.profile?.skills || [],
                            locPref: body.profile?.locPref,
                        },
                        create: {
                            userId: user.id,
                            cgpa: body.profile?.cgpa,
                            location: body.profile?.location,
                            state: body.profile?.state,
                            branch: body.profile?.branch,
                            college: body.profile?.college,
                            year: body.profile?.year,
                            sectors: body.profile?.sectors || [],
                            interests: body.profile?.interests,
                            skills: body.profile?.skills || [],
                            locPref: body.profile?.locPref,
                        },
                    });

                    // Save resume
                    if (body.resumeText) {
                        await prisma.resume.create({
                            data: {
                                userId: user.id,
                                extractedText: body.resumeText,
                                fileName: 'resume.pdf',
                            },
                        });
                    }

                    // Save result
                    await prisma.result.create({
                        data: {
                            userId: user.id,
                            recommendations: result.recommendations as any,
                            missingSkills: result.missingSkills as any,
                            roadmap: result.roadmap as any,
                            matchScores: result.recommendations.map((r) => ({
                                sector: r.sector,
                                score: r.matchScore,
                            })) as any,
                            strengths: result.strengths as any,
                        },
                    });
                }
            } catch (dbErr) {
                console.error('DB save error (non-blocking):', dbErr);
                // Don't fail the request if DB save fails
            }
        }

        return NextResponse.json(result);
    } catch (err) {
        console.error('Analyze error:', err);
        const message = err instanceof Error ? err.message : 'Analysis failed';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}

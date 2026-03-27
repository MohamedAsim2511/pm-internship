import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import prisma from '@/lib/prisma';

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const result = await prisma.result.findFirst({
            where: { userId: user.id },
            orderBy: { generatedAt: 'desc' },
        });

        if (!result) {
            return NextResponse.json({ error: 'No results found' }, { status: 404 });
        }

        return NextResponse.json({
            recommendations: result.recommendations,
            missingSkills: result.missingSkills,
            roadmap: result.roadmap,
            matchScores: result.matchScores,
            strengths: result.strengths,
            generatedAt: result.generatedAt,
        });
    } catch (err) {
        console.error('Results fetch error:', err);
        return NextResponse.json({ error: 'Failed to fetch results' }, { status: 500 });
    }
}

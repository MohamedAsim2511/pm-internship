import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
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

        const body = await request.json();
        const { skillName, courseUrl, completed, platform } = body;

        if (!skillName || !courseUrl) {
            return NextResponse.json(
                { error: 'skillName and courseUrl are required' },
                { status: 400 }
            );
        }

        // Upsert progress
        const existing = await prisma.progress.findFirst({
            where: {
                userId: user.id,
                skillName,
                courseUrl,
            },
        });

        if (existing) {
            await prisma.progress.update({
                where: { id: existing.id },
                data: { completed: completed ?? !existing.completed },
            });
        } else {
            await prisma.progress.create({
                data: {
                    userId: user.id,
                    skillName,
                    courseUrl,
                    platform: platform || null,
                    completed: completed ?? true,
                },
            });
        }

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error('Progress update error:', err);
        return NextResponse.json({ error: 'Failed to update progress' }, { status: 500 });
    }
}

export async function GET(request: Request) {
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

        const url = new URL(request.url);
        const skillName = url.searchParams.get('skillName');

        const where: Record<string, unknown> = { userId: user.id };
        if (skillName) where.skillName = skillName;

        const progress = await prisma.progress.findMany({ where });

        return NextResponse.json(progress);
    } catch (err) {
        console.error('Progress fetch error:', err);
        return NextResponse.json({ error: 'Failed to fetch progress' }, { status: 500 });
    }
}

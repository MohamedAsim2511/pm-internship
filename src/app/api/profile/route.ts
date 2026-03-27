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
            include: { profile: true },
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({
            id: user.id,
            email: user.email,
            name: user.name,
            image: user.image,
            profile: user.profile,
        });
    } catch (err) {
        console.error('Profile fetch error:', err);
        return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
    }
}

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

        const profile = await prisma.profile.upsert({
            where: { userId: user.id },
            update: {
                cgpa: body.cgpa,
                location: body.location,
                state: body.state,
                branch: body.branch,
                college: body.college,
                year: body.year,
                sectors: body.sectors,
                interests: body.interests,
                skills: body.skills,
                linkedin: body.linkedin,
                locPref: body.locPref,
            },
            create: {
                userId: user.id,
                cgpa: body.cgpa,
                location: body.location,
                state: body.state,
                branch: body.branch,
                college: body.college,
                year: body.year,
                sectors: body.sectors,
                interests: body.interests,
                skills: body.skills,
                linkedin: body.linkedin,
                locPref: body.locPref,
            },
        });

        return NextResponse.json(profile);
    } catch (err) {
        console.error('Profile save error:', err);
        return NextResponse.json({ error: 'Failed to save profile' }, { status: 500 });
    }
}

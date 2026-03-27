'use client';

import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ApplyButton() {
    return (
        <a
            href="https://www.pminternship.mca.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
        >
            <Button size="lg" className="w-full gap-2 text-lg py-6 shadow-xl shadow-[#FF9933]/20">
                Apply on Official Portal
                <ExternalLink className="w-5 h-5" />
            </Button>
        </a>
    );
}

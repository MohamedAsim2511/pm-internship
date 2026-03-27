'use client';

import { ExternalLink, CheckCircle, Circle, Clock } from 'lucide-react';
import type { CourseResource } from '@/types';
import { Badge } from '@/components/ui/badge';

interface CourseCardProps {
    resource: CourseResource;
    skillName: string;
    completed: boolean;
    onToggle: (courseUrl: string, platform: string) => void;
}

export default function CourseCard({ resource, completed, onToggle }: CourseCardProps) {
    return (
        <div
            className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 ${completed
                    ? 'bg-green-50 border-green-200'
                    : 'bg-gray-50 border-gray-200 hover:border-[#FF9933]/30'
                }`}
        >
            {/* Checkbox */}
            <button
                onClick={() => onToggle(resource.url, resource.platform)}
                className="flex-shrink-0 cursor-pointer"
            >
                {completed ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                    <Circle className="w-5 h-5 text-gray-300 hover:text-[#FF9933]" />
                )}
            </button>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${completed ? 'line-through text-gray-400' : 'text-[#0A1628]'}`}>
                    {resource.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                    <Badge variant="default">{resource.platform}</Badge>
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                        <Clock className="w-3 h-3" />
                        {resource.hours}h
                    </span>
                </div>
            </div>

            {/* Open link */}
            <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 p-2 rounded-lg hover:bg-gray-200 transition-colors"
            >
                <ExternalLink className="w-4 h-4 text-gray-400" />
            </a>
        </div>
    );
}

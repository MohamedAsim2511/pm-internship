import type { AnalysisResult } from '@/types';

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

export async function analyzeProfile(prompt: string): Promise<AnalysisResult> {
    const apiKey = process.env.OPENROUTER_API_KEY;
    const model = process.env.OPENROUTER_MODEL || 'mistralai/mistral-7b-instruct';

    if (!apiKey) {
        throw new Error('OPENROUTER_API_KEY is not set');
    }

    const response = await fetch(OPENROUTER_API_URL, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
            'X-Title': 'PM Internship AI Advisor',
        },
        body: JSON.stringify({
            model,
            messages: [
                {
                    role: 'system',
                    content:
                        'You are an expert career advisor specializing in Indian government internship programs, specifically the Prime Minister Internship Scheme. You analyze student profiles and provide JSON-formatted internship recommendations. Always respond with valid JSON only, no markdown or extra text.',
                },
                {
                    role: 'user',
                    content: prompt,
                },
            ],
            temperature: 0.7,
            max_tokens: 3000,
        }),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`OpenRouter API error: ${response.status} — ${errorText}`);
    }

    const data = await response.json();
    const content: string = data.choices?.[0]?.message?.content ?? '';

    // Extract JSON from response (handle markdown code blocks)
    let jsonStr = content;
    const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
        jsonStr = jsonMatch[1];
    }

    // Try to find JSON object in the string
    const objStart = jsonStr.indexOf('{');
    const objEnd = jsonStr.lastIndexOf('}');
    if (objStart !== -1 && objEnd !== -1) {
        jsonStr = jsonStr.slice(objStart, objEnd + 1);
    }

    try {
        const parsed = JSON.parse(jsonStr) as AnalysisResult;

        // Validate minimum structure
        if (!parsed.recommendations || !Array.isArray(parsed.recommendations)) {
            parsed.recommendations = [];
        }
        if (!parsed.strengths || !Array.isArray(parsed.strengths)) {
            parsed.strengths = [];
        }
        if (!parsed.missingSkills || !Array.isArray(parsed.missingSkills)) {
            parsed.missingSkills = [];
        }
        if (!parsed.roadmap || typeof parsed.roadmap !== 'object') {
            parsed.roadmap = {};
        }

        return parsed;
    } catch {
        // If parsing fails, return a fallback
        console.error('Failed to parse AI response:', content);
        return {
            recommendations: [
                {
                    sector: 'IT & Technology',
                    roleType: 'Software Development Intern',
                    matchScore: 70,
                    whyFit: [
                        'Your educational background aligns with technology roles',
                        'Growing demand for tech interns in the PM Internship Scheme',
                        'Strong potential for skill development in this sector',
                    ],
                    requiredSkills: ['Python', 'JavaScript', 'SQL', 'Communication'],
                    missingSkills: ['Python', 'JavaScript'],
                },
            ],
            strengths: ['Academic foundation', 'Willingness to learn', 'Analytical thinking'],
            missingSkills: ['Python', 'JavaScript', 'SQL'],
            roadmap: {
                Python: {
                    weeks: [
                        {
                            week: 1,
                            topic: 'Python Basics — Variables, Data Types, Control Flow',
                            resources: [
                                {
                                    title: 'Programming in Python — NPTEL',
                                    platform: 'NPTEL',
                                    url: 'https://nptel.ac.in/courses/106/106/106106182/',
                                    hours: 8,
                                },
                            ],
                        },
                        {
                            week: 2,
                            topic: 'Functions, OOP, and File Handling',
                            resources: [
                                {
                                    title: 'Python for Everybody',
                                    platform: 'Coursera',
                                    url: 'https://www.coursera.org/specializations/python',
                                    hours: 8,
                                },
                            ],
                        },
                        {
                            week: 3,
                            topic: 'Libraries — NumPy, Pandas basics',
                            resources: [
                                {
                                    title: 'Data Analysis with Python',
                                    platform: 'freeCodeCamp',
                                    url: 'https://www.freecodecamp.org/learn/data-analysis-with-python/',
                                    hours: 10,
                                },
                            ],
                        },
                        {
                            week: 4,
                            topic: 'Mini Project & Practice Problems',
                            resources: [
                                {
                                    title: 'HackerRank Python Practice',
                                    platform: 'HackerRank',
                                    url: 'https://www.hackerrank.com/domains/python',
                                    hours: 10,
                                },
                            ],
                        },
                    ],
                    totalWeeks: 4,
                },
            },
        };
    }
}

export function buildAnalysisPrompt(data: {
    resumeText: string;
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
}): string {
    return `Analyze this Indian student's profile for the Prime Minister Internship Scheme and provide internship recommendations.

STUDENT PROFILE:
- Name: ${data.name}
- College: ${data.college}
- Branch: ${data.branch}
- CGPA: ${data.cgpa}/10
- Year of Study: ${data.year}
- Location: ${data.location}, ${data.state}
- Location Preference: ${data.locPref}
- Current Skills: ${data.skills.join(', ') || 'Not specified'}
- Preferred Sectors: ${data.sectors.join(', ') || 'Open to all'}
- Interests: ${data.interests || 'Not specified'}

RESUME TEXT:
${data.resumeText || 'No resume provided'}

PM INTERNSHIP SCHEME SECTORS:
Manufacturing & Production, Infrastructure & Construction, Energy & Power, Financial Services & Banking, IT & Technology, Healthcare & Pharmaceuticals, Agriculture & Food Processing, Automobile & Auto Components, Chemicals & Petrochemicals, FMCG & Retail, Logistics & Supply Chain, Media & Entertainment, Telecom, Education & Skill Development

Provide your response as valid JSON with this exact structure (no markdown, no extra text):
{
  "recommendations": [
    {
      "sector": "sector name from the list above",
      "roleType": "specific role title",
      "matchScore": 85,
      "whyFit": ["reason1", "reason2", "reason3"],
      "requiredSkills": ["skill1", "skill2", "skill3", "skill4"],
      "missingSkills": ["skill1", "skill2"]
    }
  ],
  "strengths": ["strength1", "strength2", "strength3", "strength4", "strength5"],
  "missingSkills": ["skill1", "skill2", "skill3"],
  "roadmap": {
    "skillName": {
      "weeks": [
        {
          "week": 1,
          "topic": "what to learn this week",
          "resources": [
            {
              "title": "course or resource title",
              "platform": "platform name",
              "url": "https://actual-url.com",
              "hours": 8
            }
          ]
        }
      ],
      "totalWeeks": 4
    }
  }
}

RULES:
- Provide 3-5 recommendations sorted by matchScore (highest first)
- matchScore should be between 50-95 based on profile fit
- Each recommendation must have exactly 3 whyFit reasons
- Missing skills should be skills the student needs but doesn't have
- Roadmap should cover each missing skill with 3-6 weekly plans
- Use real Indian learning platforms (NPTEL, Coursera, Udemy, etc.)
- Consider the student's branch, skills, and interests when matching
- Be encouraging but honest about skill gaps`;
}

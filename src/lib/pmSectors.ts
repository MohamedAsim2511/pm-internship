export const PM_INTERNSHIP_SECTORS = [
    'Manufacturing & Production',
    'Infrastructure & Construction',
    'Energy & Power',
    'Financial Services & Banking',
    'IT & Technology',
    'Healthcare & Pharmaceuticals',
    'Agriculture & Food Processing',
    'Automobile & Auto Components',
    'Chemicals & Petrochemicals',
    'FMCG & Retail',
    'Logistics & Supply Chain',
    'Media & Entertainment',
    'Telecom',
    'Education & Skill Development',
] as const;

export type PMSector = (typeof PM_INTERNSHIP_SECTORS)[number];

export const SECTOR_ICONS: Record<string, string> = {
    'Manufacturing & Production': '🏭',
    'Infrastructure & Construction': '🏗️',
    'Energy & Power': '⚡',
    'Financial Services & Banking': '🏦',
    'IT & Technology': '💻',
    'Healthcare & Pharmaceuticals': '🏥',
    'Agriculture & Food Processing': '🌾',
    'Automobile & Auto Components': '🚗',
    'Chemicals & Petrochemicals': '🧪',
    'FMCG & Retail': '🛒',
    'Logistics & Supply Chain': '🚚',
    'Media & Entertainment': '🎬',
    'Telecom': '📡',
    'Education & Skill Development': '📚',
};

export const INDIAN_STATES = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar',
    'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
    'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
    'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya',
    'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
    'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Andaman & Nicobar Islands', 'Chandigarh', 'Dadra & Nagar Haveli and Daman & Diu',
    'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
];

export const COMMON_SKILLS = [
    'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C',
    'React', 'Angular', 'Vue.js', 'Node.js', 'Express.js',
    'HTML/CSS', 'SQL', 'MongoDB', 'PostgreSQL', 'MySQL',
    'Machine Learning', 'Data Analysis', 'Data Science',
    'Deep Learning', 'NLP', 'Computer Vision',
    'Excel', 'Power BI', 'Tableau',
    'Financial Modeling', 'Accounting', 'Tally',
    'Digital Marketing', 'SEO', 'Content Writing',
    'Communication', 'Leadership', 'Project Management',
    'AutoCAD', 'SolidWorks', 'MATLAB',
    'Supply Chain Management', 'Operations Management',
    'Research', 'Data Entry', 'Graphic Design',
    'Figma', 'Adobe Photoshop', 'Canva',
    'Git', 'Docker', 'AWS', 'Azure',
    'Cybersecurity', 'Networking',
    'Medical Coding', 'Pharmaceutical Research',
    'Agricultural Science', 'Food Technology',
];

'use client';

import { motion } from 'framer-motion';
import { Building2, Clock, IndianRupee, Users } from 'lucide-react';

const stats = [
    { icon: Building2, label: '500+ Companies', sub: 'Top Indian firms participating' },
    { icon: Clock, label: '12 Months Duration', sub: 'Full-year internship program' },
    { icon: IndianRupee, label: '₹5,000/month Stipend', sub: 'Government-supported stipend' },
    { icon: Users, label: '21–24 Age Group', sub: 'For eligible Indian youth' },
];

export default function Stats() {
    return (
        <section className="py-16 bg-gradient-to-r from-[#0A1628] to-[#1A2E4A]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((s, i) => (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            className="text-center p-6 rounded-xl bg-white/5 backdrop-blur border border-white/10 hover:bg-white/10 transition-colors duration-300"
                        >
                            <s.icon className="w-8 h-8 text-[#FF9933] mx-auto mb-3" />
                            <h3 className="text-white font-bold text-xl mb-1">{s.label}</h3>
                            <p className="text-gray-400 text-sm">{s.sub}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

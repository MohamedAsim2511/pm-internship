'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/shared/Navbar';
import Hero from '@/components/landing/Hero';
import HowItWorks from '@/components/landing/HowItWorks';
import Stats from '@/components/landing/Stats';
import Footer from '@/components/landing/Footer';
import { PM_INTERNSHIP_SECTORS, SECTOR_ICONS } from '@/lib/pmSectors';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <Stats />

        {/* Sectors Showcase */}
        <section className="py-24 bg-[#F4F6F9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#0A1628] mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                PM Internship Sectors
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                The scheme covers 14 diverse sectors across India&apos;s top companies
              </p>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {PM_INTERNSHIP_SECTORS.map((sector, i) => (
                <motion.div
                  key={sector}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-[#FF9933]/30 transition-all duration-300 text-center cursor-default"
                >
                  <div className="text-3xl mb-2">{SECTOR_ICONS[sector]}</div>
                  <p className="text-sm font-medium text-[#0A1628]">{sector}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

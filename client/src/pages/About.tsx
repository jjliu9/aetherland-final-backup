import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/LanguageContext';
import { t } from '@/components/translations';
import Navigation from '@/components/Navigation';
import { ArrowRight } from 'lucide-react';

export default function About() {
  const { language } = useLanguage();

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="bg-[#0a0f1c] min-h-screen text-white overflow-x-hidden">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="text-[#7a8599] text-sm tracking-widest uppercase">ABOUT</span>
            <h1 className="text-5xl md:text-6xl font-light mt-4 leading-tight">
              Corporate Structure & Strategic Roles
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Corporate Structure */}
      <section className="py-20 px-6 border-t border-[#1e2738]">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            {...fadeInUp}
            className="text-[#7a8599] text-sm tracking-widest uppercase mb-12"
          >
            Corporate Structure
          </motion.h2>

          {/* AETHERLAND JAPAN */}
          <motion.div
            {...fadeInUp}
            className="mb-20 border border-[#1e2738] rounded p-8"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 border border-[#c9a962] rounded flex items-center justify-center flex-shrink-0">
                <span className="text-[#c9a962] text-lg">🏢</span>
              </div>
              <div>
                <h3 className="text-2xl font-light mb-2">AETHERLAND JAPAN</h3>
                <p className="text-[#7a8599] text-sm">Holding & Governance Company</p>
              </div>
            </div>

            <p className="text-[#a0aab8] mb-8 leading-relaxed">
              AETHERLAND is the holding and governance core. We focus on system-level coordination, defining standards for AI-driven unmanned operations, and acting as the primary interface with regulators.
            </p>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-[#c9a962] text-sm tracking-widest uppercase mb-4">Address</h4>
                <p className="text-[#7a8599] text-sm mb-2">〒102-0074</p>
                <p className="text-[#7a8599] text-sm mb-4">東京都千代田区九段南2-4-12</p>
                <p className="text-[#7a8599] text-sm mb-4">アビスタ九段ビル7階</p>
                <p className="text-[#7a8599] text-sm">
                  Abista Kudan Building 7F, 2-4-12 Kudan-minami,<br />
                  Chiyoda-ku, Tokyo 102-0074, Japan
                </p>
              </div>

              <div>
                <h4 className="text-[#c9a962] text-sm tracking-widest uppercase mb-4">Business Activities</h4>
                <ul className="space-y-2 text-[#7a8599] text-sm">
                  <li>• System governance & standards</li>
                  <li>• Regulatory interface</li>
                  <li>• Subsidiary oversight</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* HOLLYWAY */}
          <motion.div
            {...fadeInUp}
            className="mb-20 border border-[#1e2738] rounded p-8"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 border border-[#c9a962] rounded flex items-center justify-center flex-shrink-0">
                <span className="text-[#c9a962] text-lg">⚙️</span>
              </div>
              <div>
                <h3 className="text-2xl font-light mb-2">HOLLYWAY</h3>
                <p className="text-[#7a8599] text-sm">Industrial Execution Arm</p>
              </div>
            </div>

            <p className="text-[#a0aab8] mb-8 leading-relaxed">
              HOLLYWAY is the industrial execution arm. We transform AI governance requirements into manufacturable, reliable, and scalable physical systems through our unmanned reference factory and OEM/ODM enablement.
            </p>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-[#c9a962] text-sm tracking-widest uppercase mb-4">Focus Area</h4>
                <ul className="space-y-2 text-[#7a8599] text-sm">
                  <li>• AI-Powered Drones</li>
                  <li>• Weather-Resistant Design</li>
                  <li>• Professional Manufacturing</li>
                </ul>
              </div>

              <div>
                <h4 className="text-[#c9a962] text-sm tracking-widest uppercase mb-4">Core Positioning</h4>
                <p className="text-[#7a8599] text-sm italic mb-4">
                  "AETHERLAND develops markets through governance and trust. HOLLYWAY develops industries through manufacturing and execution."
                </p>
                <p className="text-[#7a8599] text-sm">
                  Production capacity is intentionally capped. Scalability is achieved through governance and partnerships, not factory expansion.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-6 border-t border-[#1e2738]">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            {...fadeInUp}
            className="text-[#7a8599] text-sm tracking-widest uppercase mb-12"
          >
            Core Values
          </motion.h2>

          <p className="text-[#7a8599] text-sm tracking-widest uppercase mb-12">What guides our work.</p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Responsibility First',
                description: 'Every technical decision is an ethical decision. We build with constraints, not despite them.'
              },
              {
                title: 'Long-Term Thinking',
                description: 'We optimize for decades, not quarters. Infrastructure must outlast its creators.'
              },
              {
                title: 'Institutional Integration',
                description: 'Systems designed to work within society\'s governance structures, not around them.'
              }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="border border-[#1e2738] rounded p-6"
              >
                <h3 className="text-lg font-light mb-4">{value.title}</h3>
                <p className="text-[#7a8599] text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 border-t border-[#1e2738]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            {...fadeInUp}
            className="mb-8"
          >
            <h2 className="text-4xl font-light mb-6">Ready to explore partnerships?</h2>
            <p className="text-[#7a8599] mb-8">
              AETHERLAND JAPAN<br />
              Autonomous drone systems for disaster response and social resilience. Built with HOLLYWAY hardware, operated by AETHERLAND JAPAN AI.
            </p>
          </motion.div>

          <motion.button
            {...fadeInUp}
            className="px-8 py-4 border-2 border-[#c9a962] text-[#c9a962] hover:bg-[#c9a962] hover:text-[#0a0f1c] transition-all duration-300 font-light tracking-wide flex items-center gap-2 mx-auto"
          >
            Learn More <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1e2738] py-12 px-6 mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h4 className="text-[#c9a962] text-sm tracking-widest uppercase mb-4">Navigate</h4>
              <ul className="space-y-2 text-[#7a8599] text-sm">
                <li><a href="/about" className="hover:text-[#c9a962] transition-colors">About</a></li>
                <li><a href="/" className="hover:text-[#c9a962] transition-colors">2026 Tour</a></li>
                <li><a href="/solutions" className="hover:text-[#c9a962] transition-colors">Solutions</a></li>
                <li><a href="/" className="hover:text-[#c9a962] transition-colors">What</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#c9a962] text-sm tracking-widest uppercase mb-4">Engage</h4>
              <ul className="space-y-2 text-[#7a8599] text-sm">
                <li><a href="/governance" className="hover:text-[#c9a962] transition-colors">Governance</a></li>
                <li><a href="/" className="hover:text-[#c9a962] transition-colors">Participation</a></li>
                <li><a href="/" className="hover:text-[#c9a962] transition-colors">Participate →</a></li>
              </ul>
            </div>

            <div>
              <p className="text-[#7a8599] text-sm">
                〒102-0074<br />
                東京都千代田区九段南2-4-12<br />
                アビスタ九段ビル7階
              </p>
            </div>
          </div>

          <div className="border-t border-[#1e2738] pt-8 text-center text-[#7a8599] text-sm">
            <p>© 2026 AETHERLAND. Building for decades.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

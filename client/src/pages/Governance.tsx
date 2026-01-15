import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/LanguageContext';
import { t } from '@/components/translations';
import Navigation from '@/components/Navigation';
import { Shield, Lock, Scale, Eye, ArrowRight } from 'lucide-react';

export default function Governance() {
  const { language } = useLanguage();

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const principles = [
    {
      icon: Shield,
      title: 'Safety Management System (SMS)',
      description: 'Our SMS framework ensures systematic safety management through risk identification, assessment, and mitigation. This is the foundation of all autonomous operations.',
      features: [
        'Risk identification and assessment protocols',
        'Continuous safety monitoring and improvement',
        'Compliance with aviation safety standards'
      ]
    },
    {
      icon: Lock,
      title: 'Data Sovereignty & Privacy',
      description: 'Collected data belongs to the communities it serves. Data is not extracted, sold, or used beyond the stated mission.',
      features: [
        'Local data storage options',
        'Clear retention and deletion policies',
        'No secondary commercialization'
      ]
    },
    {
      icon: Scale,
      title: 'Regulatory Partnership',
      description: 'We co-design regulatory sandboxes, translate requirements into technical standards, and feed operational data back into policy optimization.',
      features: [
        'Co-design of pilot programs',
        'Technical standard translation',
        'Policy feedback mechanisms'
      ]
    },
    {
      icon: Eye,
      title: 'Transparent & Auditable Operations',
      description: 'Every decision made by the system can be explained, audited, and reviewed. Complete audit trails for all autonomous decisions.',
      features: [
        'Explainable AI methodologies',
        'Regular public reporting',
        'Clear responsibility chains'
      ]
    }
  ];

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
            <span className="text-[#7a8599] text-sm tracking-widest uppercase">Governance & Responsibility</span>
            <h1 className="text-5xl md:text-6xl font-light mt-4 leading-tight mb-6">
              A system partner to regulators, not a regulated vendor.
            </h1>
            <p className="text-[#a0aab8] text-lg leading-relaxed italic">
              "Infrastructure must be boring, predictable, and trustworthy — especially when everything else is not."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 px-6 border-t border-[#1e2738]">
        <div className="max-w-4xl mx-auto">
          <motion.p
            {...fadeInUp}
            className="text-[#a0aab8] text-lg leading-relaxed"
          >
            AETHERLAND co-designs regulatory sandboxes and pilot programs, translates regulatory requirements into technical standards, and feeds operational data back into policy optimization.
          </motion.p>
        </div>
      </section>

      {/* Principles Grid */}
      <section className="py-20 px-6 border-t border-[#1e2738]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {principles.map((principle, idx) => {
              const Icon = principle.icon;
              return (
                <motion.div
                  key={idx}
                  {...fadeInUp}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="border border-[#1e2738] rounded p-8 hover:border-[#c9a962] transition-colors duration-300"
                >
                  <div className="flex items-start gap-4 mb-6">
                    <Icon className="w-6 h-6 text-[#c9a962] flex-shrink-0 mt-1" />
                    <h3 className="text-2xl font-light">{principle.title}</h3>
                  </div>

                  <p className="text-[#a0aab8] mb-6 leading-relaxed">
                    {principle.description}
                  </p>

                  <ul className="space-y-3">
                    {principle.features.map((feature, fidx) => (
                      <li key={fidx} className="text-[#7a8599] text-sm flex items-start gap-3">
                        <span className="text-[#c9a962] mt-1">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="py-20 px-6 border-t border-[#1e2738]">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            {...fadeInUp}
            className="text-[#7a8599] text-sm tracking-widest uppercase mb-12"
          >
            Operating Principles
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Operation',
                subtitle: 'Day-to-day system management and mission execution',
                entity: 'AETHERLAND Operations'
              },
              {
                title: 'Oversight',
                subtitle: 'Independent review of system behavior and decisions',
                entity: 'External Advisory Board'
              },
              {
                title: 'Accountability',
                subtitle: 'Long-term responsibility for outcomes and impacts',
                entity: 'Institutional Partners'
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="border border-[#1e2738] rounded p-6"
              >
                <h3 className="text-xl font-light mb-2">{item.title}</h3>
                <p className="text-[#7a8599] text-sm mb-4">{item.subtitle}</p>
                <p className="text-[#c9a962] text-sm font-light">{item.entity}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Message */}
      <section className="py-20 px-6 border-t border-[#1e2738]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            {...fadeInUp}
            className="mb-8"
          >
            <p className="text-[#a0aab8] text-lg leading-relaxed mb-6">
              AETHERLAND's governance is not bureaucratic control, but ensures autonomous system safety, transparency, and trust through multi-level accountability structures and SMS systems.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 border-t border-[#1e2738]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            {...fadeInUp}
            className="mb-8"
          >
            <h2 className="text-4xl font-light mb-6">Interested in strategic partnership?</h2>
            <p className="text-[#7a8599] mb-8">
              Join us in building trustworthy autonomous infrastructure for the future.
            </p>
          </motion.div>

          <motion.button
            {...fadeInUp}
            className="px-8 py-4 border-2 border-[#c9a962] text-[#c9a962] hover:bg-[#c9a962] hover:text-[#0a0f1c] transition-all duration-300 font-light tracking-wide flex items-center gap-2 mx-auto"
          >
            Become a Strategic Partner <ArrowRight className="w-4 h-4" />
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

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/LanguageContext';
import { t } from '@/components/translations';
import Navigation from '@/components/Navigation';
import { ArrowRight, Cpu, Zap, Shield, Layers } from 'lucide-react';

export default function Building() {
  const { language } = useLanguage();

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const buildingPhases = [
    {
      number: '01',
      title: 'Autonomous Drone Operations',
      subtitle: 'Intelligence that flies',
      description: 'AI-driven drone systems that can plan, execute, and adapt flight missions without requiring continuous pilot oversight.',
      features: [
        'AI Flight Planning - Autonomous route optimization, no-fly zone avoidance, and mission prioritization based on real-time weather and terrain conditions',
        'No Pilot Dependency - Drone fleets designed to launch, navigate, and land independently, eliminating the human availability bottleneck'
      ],
      icon: Cpu
    },
    {
      number: '02',
      title: 'Resilient Energy Systems',
      subtitle: 'Power that persists',
      description: 'Hot-swappable battery and charging infrastructure enabling 24/7 continuous operations.',
      features: [
        'Automated Battery Swapping - 50-second battery replacement cycles with zero human intervention',
        'Distributed Charging Network - Multiple docking stations forming a relay network for long-distance operations',
        'Extreme Weather Resilience - Operates in -35°C to 60°C conditions with Force 7 wind resistance'
      ],
      icon: Zap
    },
    {
      number: '03',
      title: 'Governed Manufacturing',
      subtitle: 'Quality at scale',
      description: 'HOLLYWAY reference factory transforms governance requirements into reliable, auditable physical systems.',
      features: [
        '24/7 Unmanned Operations - Fully autonomous production from assembly to testing',
        'Complete Traceability - 100% quality audit trail for every component and assembly',
        'OEM/ODM Enablement - Modular architecture supporting partner manufacturing at scale'
      ],
      icon: Shield
    },
    {
      number: '04',
      title: 'Integrated Intelligence',
      subtitle: 'Data that decides',
      description: 'H.O.P.E. platform combines autonomous flight, 3D mapping, and AI analysis for real-time decision-making.',
      features: [
        'Real-time Data Processing - Cloud-based AI analysis with edge computing capabilities',
        'Digital Twin Generation - Automatic 3D model creation using 3D Gaussian technology',
        'Autonomous Task Assignment - One-click mission planning optimized by machine learning'
      ],
      icon: Layers
    }
  ];

  const productHighlights = [
    {
      title: 'The Iron Series',
      subtitle: 'Industrial Drone Platform',
      specs: [
        '52 min maximum battery life',
        '100 TOPS onboard AI processing',
        'Dual-mode transmission (4G/5G + Microwave)',
        'IP55/IP65 industrial protection rating',
        'Interchangeable sensor pods',
        'RTK centimeter-level positioning'
      ],
      link: 'https://www.hollywaytec.com/the-iron-series/'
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
            <span className="text-[#7a8599] text-sm tracking-widest uppercase">What We Are Building</span>
            <h1 className="text-5xl md:text-6xl font-light mt-4 leading-tight mb-6">
              Transforming manufacturing capability into a stable, repeatable, and governed industrial service model.
            </h1>
            <p className="text-[#a0aab8] text-lg leading-relaxed max-w-2xl">
              Phases II-IV focus on integrating strategic supply chain partners to establish a governed, flexible, and market-responsive manufacturing network—not internal capacity expansion.
            </p>
            <blockquote className="mt-8 pl-6 border-l-2 border-[#c9a962] text-[#c9a962] italic">
              "Production capacity is intentionally capped. Scalability is achieved through governance and partnerships, not factory expansion."
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* Building Phases */}
      <section className="py-20 px-6 border-t border-[#1e2738]">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-12">
            {buildingPhases.map((phase, idx) => {
              const Icon = phase.icon;
              return (
                <motion.div
                  key={idx}
                  {...fadeInUp}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="border border-[#1e2738] rounded p-8"
                >
                  <div className="flex items-start gap-6 mb-6">
                    <div className="text-[#c9a962] text-4xl font-light">{phase.number}</div>
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-4">
                        <Icon className="w-6 h-6 text-[#c9a962] flex-shrink-0 mt-1" />
                        <div>
                          <h2 className="text-3xl font-light">{phase.title}</h2>
                          <p className="text-[#c9a962] text-sm mt-2">{phase.subtitle}</p>
                        </div>
                      </div>
                      <p className="text-[#a0aab8] leading-relaxed mb-6">
                        {phase.description}
                      </p>
                      <ul className="space-y-3">
                        {phase.features.map((feature, fidx) => (
                          <li key={fidx} className="text-[#7a8599] text-sm flex items-start gap-3">
                            <span className="text-[#c9a962] mt-1">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="py-20 px-6 border-t border-[#1e2738] bg-[#080c16]">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            {...fadeInUp}
            className="text-[#7a8599] text-sm tracking-widest uppercase mb-12"
          >
            Product Specifications
          </motion.h2>

          {productHighlights.map((product, idx) => (
            <motion.div
              key={idx}
              {...fadeInUp}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="border border-[#1e2738] rounded p-8 mb-8"
            >
              <h3 className="text-3xl font-light mb-2">{product.title}</h3>
              <p className="text-[#c9a962] text-sm mb-6">{product.subtitle}</p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-[#c9a962] text-sm tracking-widest uppercase mb-4">Key Specifications</h4>
                  <ul className="space-y-3">
                    {product.specs.map((spec, sidx) => (
                      <li key={sidx} className="text-[#7a8599] text-sm flex items-start gap-3">
                        <span className="text-[#c9a962] mt-1">✓</span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-center">
                  <a
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#c9a962] hover:text-[#d4b876] transition-colors"
                  >
                    View Full Specifications
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOLLYWAY Reference Factory */}
      <section className="py-20 px-6 border-t border-[#1e2738]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            {...fadeInUp}
            className="mb-12"
          >
            <h2 className="text-[#7a8599] text-sm tracking-widest uppercase mb-4">HOLLYWAY Reference Factory</h2>
            <h3 className="text-4xl font-light mb-6">The Never-Sleeping Factory</h3>
            <p className="text-[#a0aab8] text-lg leading-relaxed mb-8">
              Our 24/7 unmanned reference manufacturing center demonstrates how AI governance requirements can be transformed into reliable, scalable physical systems. By integrating proprietary production software, robotic arms from leading suppliers, and self-developed technologies, HOLLYWAY achieves unprecedented speed, precision, and consistency in drone manufacturing.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                label: '24/7',
                title: 'Unmanned Operation',
                description: 'Fully autonomous manufacturing from assembly to testing'
              },
              {
                label: '2,000+',
                title: 'Annual Capacity',
                description: 'Drones and charging stations produced per year'
              },
              {
                label: '100%',
                title: 'Traceability',
                description: 'Complete quality audit trail for every unit'
              }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="border border-[#1e2738] rounded p-8 text-center"
              >
                <p className="text-[#c9a962] text-4xl font-light mb-3">{stat.label}</p>
                <p className="text-white/90 font-light mb-2">{stat.title}</p>
                <p className="text-[#5a6577] text-sm">{stat.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            {...fadeInUp}
            className="mt-12 text-center"
          >
            <a
              href="https://www.youtube.com/watch?v=aor36Apepk4"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#c9a962] text-[#0a0f1c] px-8 py-4 text-sm tracking-wide font-medium hover:bg-[#d4b876] transition-colors"
            >
              Watch Production Line Video
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 border-t border-[#1e2738] bg-[#080c16]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            {...fadeInUp}
            className="mb-8"
          >
            <h2 className="text-4xl font-light mb-6">Interested in partnership?</h2>
            <p className="text-[#7a8599] mb-8">
              We're seeking strategic partners to join our vision of building resilient, governed autonomous drone infrastructure.
            </p>
          </motion.div>

          <motion.button
            {...fadeInUp}
            className="px-8 py-4 bg-[#c9a962] text-[#0a0f1c] hover:bg-[#d4b876] transition-all duration-300 font-light tracking-wide flex items-center gap-2 mx-auto"
          >
            Get in Touch <ArrowRight className="w-4 h-4" />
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
                <li><a href="/global-tour" className="hover:text-[#c9a962] transition-colors">2026 Tour</a></li>
                <li><a href="/solutions" className="hover:text-[#c9a962] transition-colors">Solutions</a></li>
                <li><a href="/building" className="hover:text-[#c9a962] transition-colors">What</a></li>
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

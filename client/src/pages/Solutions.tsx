import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/LanguageContext';
import { t } from '@/components/translations';
import Navigation from '@/components/Navigation';
import { MapPin, Zap, Truck, Eye, ArrowRight } from 'lucide-react';

export default function Solutions() {
  const { language } = useLanguage();

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const solutions = [
    {
      icon: MapPin,
      title: 'Disaster 3D Mapping',
      description: 'Automatically generate high-precision 3D maps of affected areas for insurance claims, reconstruction planning, and damage assessment.',
      features: [
        'Real-time 3D model generation',
        'Georeferenced imagery',
        'Change detection analysis'
      ]
    },
    {
      icon: Zap,
      title: 'Infrastructure Auto-Inspection',
      description: '24/7 automated monitoring of power lines, bridges, pipelines, and critical infrastructure. Early anomaly detection.',
      features: [
        'Scheduled auto-patrol',
        'AI anomaly detection',
        'Preventive maintenance reports'
      ]
    },
    {
      icon: Truck,
      title: 'Emergency Supply Delivery',
      description: 'Rapid delivery of medical supplies and relief materials to isolated areas. Aerial response when roads are blocked.',
      features: [
        'Up to 5kg payload',
        'Autonomous delivery routes',
        'Adverse weather capability'
      ]
    },
    {
      icon: Eye,
      title: 'Real-time Situational Awareness',
      description: 'Deliver live footage and AI analysis from disaster sites to decision-makers instantly. Enable rapid response.',
      features: [
        '4K live streaming',
        'AI object detection',
        'Multi-drone coordination'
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
            <span className="text-[#7a8599] text-sm tracking-widest uppercase">Solutions</span>
            <h1 className="text-5xl md:text-6xl font-light mt-4 leading-tight mb-6">
              Solving real-world challenges from above.
            </h1>
            <p className="text-[#a0aab8] text-lg leading-relaxed">
              HOLLYWAY supports AI-driven drone platforms, charging and energy infrastructure, and modular hardware architectures compatible with evolving AI models. Commercialization emphasizes reliability, manufacturability, and lifecycle support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 px-6 border-t border-[#1e2738]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((solution, idx) => {
              const Icon = solution.icon;
              return (
                <motion.div
                  key={idx}
                  {...fadeInUp}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="border border-[#1e2738] rounded p-8 hover:border-[#c9a962] transition-colors duration-300"
                >
                  <div className="flex items-start gap-4 mb-6">
                    <Icon className="w-6 h-6 text-[#c9a962] flex-shrink-0 mt-1" />
                    <h3 className="text-2xl font-light">{solution.title}</h3>
                  </div>

                  <p className="text-[#a0aab8] mb-6 leading-relaxed">
                    {solution.description}
                  </p>

                  <ul className="space-y-3">
                    {solution.features.map((feature, fidx) => (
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

      {/* Video Section Placeholder */}
      <section className="py-20 px-6 border-t border-[#1e2738]">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            {...fadeInUp}
            className="text-[#7a8599] text-sm tracking-widest uppercase mb-12"
          >
            Featured Videos
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Hollyway - True fully autonomous Drone-in-a-Box solution',
                placeholder: 'YouTube Video 1'
              },
              {
                title: 'Unveiling the Never-Sleeping Factory',
                placeholder: 'YouTube Video 2'
              }
            ].map((video, idx) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="border border-[#1e2738] rounded overflow-hidden"
              >
                <div className="aspect-video bg-[#0f1420] flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 border-2 border-[#c9a962] rounded-full flex items-center justify-center mx-auto mb-4">
                      <div className="w-0 h-0 border-l-8 border-l-[#c9a962] border-t-5 border-t-transparent border-b-5 border-b-transparent ml-1" />
                    </div>
                    <p className="text-[#7a8599] text-sm">{video.placeholder}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-light mb-4">{video.title}</h3>
                  <a href="#" className="text-[#c9a962] text-sm hover:underline">
                    Watch on YouTube →
                  </a>
                </div>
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
            <h2 className="text-4xl font-light mb-6">Ready to transform your operations?</h2>
            <p className="text-[#7a8599] mb-8">
              Contact us to learn more about how HOLLYWAY solutions can address your specific challenges.
            </p>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              {...fadeInUp}
              href="/"
              className="px-8 py-4 bg-[#c9a962] text-[#0a0f1c] hover:bg-[#d4b570] transition-all duration-300 font-light tracking-wide inline-flex items-center gap-2 justify-center"
            >
              Visit HOLLYWAY Website <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              {...fadeInUp}
              href="/"
              className="px-8 py-4 border-2 border-[#c9a962] text-[#c9a962] hover:bg-[#c9a962] hover:text-[#0a0f1c] transition-all duration-300 font-light tracking-wide inline-flex items-center gap-2 justify-center"
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>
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

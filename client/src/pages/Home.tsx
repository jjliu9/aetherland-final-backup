import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { t } from '@/components/translations';
import Navigation from '@/components/Navigation';

export default function Home() {
  const { language } = useLanguage();
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <div className="bg-[#0a0f1c] min-h-screen text-white overflow-x-hidden">
      <Navigation />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-24">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1c] via-[#0a0f1c]/95 to-[#0a0f1c]/90" />
        
        <motion.div 
          style={{ opacity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <motion.path
                d="M0,50 Q25,30 50,50 T100,50"
                stroke="#c9a962"
                strokeWidth="0.2"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </svg>
          </div>
        </motion.div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#c9a962] uppercase tracking-[0.2em] text-xs mb-6">
              {t('home.orchestrator', language)}
            </p>
            <h1 className="text-5xl md:text-7xl font-extralight leading-tight mb-6">
              {t('home.headline', language)}
              <br />
              <span className="text-[#c9a962]">{t('home.headlineAccent', language)}</span>
            </h1>
            <p className="text-[#c9a962] text-lg md:text-xl mb-8 font-light italic">
              {t('home.quote', language)}
            </p>
            <p className="text-[#7a8599] text-base md:text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
              {t('home.description', language)}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button className="inline-flex items-center justify-center gap-3 bg-[#c9a962] text-[#0a0f1c] px-8 py-4 text-sm tracking-wide font-medium hover:bg-[#d4b876] transition-colors duration-300">
                {t('home.requestMaterials', language)}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="inline-flex items-center justify-center gap-3 border-2 border-[#c9a962] text-[#c9a962] px-8 py-4 text-sm tracking-wide hover:bg-[#c9a962]/10 transition-colors duration-300">
                {t('home.scheduleSite', language)}
              </button>
            </div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex justify-center"
            >
              <ChevronDown className="w-6 h-6 text-[#c9a962]" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Discover Model */}
      <section className="py-16 px-6 text-center">
        <p className="text-[#5a6577] uppercase tracking-widest text-xs">
          {t('home.discoverModel', language)}
        </p>
      </section>

      {/* Hollyway Section */}
      <section className="py-32 px-6 bg-[#080c16]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <p className="text-[#c9a962] uppercase tracking-[0.2em] text-xs mb-4">
              {t('home.hollyway', language)}
            </p>
            <p className="text-2xl md:text-3xl font-extralight text-[#c9a962] mb-8 italic">
              {t('home.hollywayQuote', language)}
            </p>
            <p className="text-[#7a8599] text-lg leading-relaxed mb-8">
              {t('home.hollywayDesc', language)}
            </p>
            <p className="text-[#5a6577] text-base mb-12">
              {t('home.hollywayCenter', language)}
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { label: '24/7', title: t('home.unmanned', language), desc: t('home.autonomous', language) },
                { label: '2,000+', title: t('home.capacity', language), desc: t('home.drones', language) },
                { label: '100%', title: t('home.traceability', language), desc: t('home.audit', language) }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="border border-[#1e2738] p-8 text-center"
                >
                  <p className="text-[#c9a962] text-3xl font-light mb-3">{item.label}</p>
                  <p className="text-white/90 font-light mb-2">{item.title}</p>
                  <p className="text-[#5a6577] text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Resilience Engine */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#c9a962] uppercase tracking-[0.2em] text-xs mb-4">
              {t('home.resilience', language)}
            </p>
            <p className="text-2xl md:text-3xl font-extralight text-[#c9a962] mb-8 italic">
              {t('home.resilienceQuote', language)}
            </p>
            <p className="text-[#7a8599] text-lg leading-relaxed mb-8">
              {t('home.resilienceDesc', language)}
            </p>
            <button className="inline-flex items-center gap-3 text-[#c9a962] hover:text-[#d4b876] transition-colors">
              {t('home.exploreSolutions', language)}
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Operations */}
      <section className="py-32 px-6 bg-[#080c16]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <p className="text-[#c9a962] uppercase tracking-[0.2em] text-xs mb-4">
              {t('home.operations', language)}
            </p>
            <h2 className="text-3xl md:text-4xl font-extralight mb-4">
              {t('home.operationsSubtitle', language)}
            </h2>
            <p className="text-[#7a8599] text-lg mb-12">
              {t('home.operationsDesc', language)}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { phase: t('home.before', language), title: t('home.inspection', language), subtitle: t('home.dataAsset', language), desc: t('home.inspectionDesc', language) },
              { phase: t('home.during', language), title: t('home.awareness', language), subtitle: t('home.reliability', language), desc: t('home.awarenessDesc', language) },
              { phase: t('home.after', language), title: t('home.mapping', language), subtitle: t('home.evidence', language), desc: t('home.mappingDesc', language) }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="border border-[#1e2738] p-8"
              >
                <p className="text-[#c9a962] uppercase tracking-widest text-xs mb-4">{item.phase}</p>
                <h3 className="text-xl font-light text-white/90 mb-2">{item.title}</h3>
                <p className="text-[#c9a962] text-sm mb-4">{item.subtitle}</p>
                <p className="text-[#5a6577] text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <button className="inline-flex items-center gap-3 text-[#c9a962] hover:text-[#d4b876] transition-colors">
              {t('home.seeOperations', language)}
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Group Structure */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <p className="text-[#c9a962] uppercase tracking-[0.2em] text-xs mb-4">
              {t('home.groupStructure', language)}
            </p>
            <h2 className="text-3xl md:text-4xl font-extralight">
              {t('home.division', language)}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              { title: 'AETHERLAND JAPAN', subtitle: t('home.holding', language), items: [t('home.standards', language), t('home.governance', language), t('home.regulatory', language), t('home.capital', language)] },
              { title: 'HOLLYWAY', subtitle: t('home.manufacturing', language), items: [t('home.refMfg', language), t('home.oem', language), t('home.quality', language), t('home.partners', language)] }
            ].map((group, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="border border-[#1e2738] p-8"
              >
                <h3 className="text-2xl font-light text-white/90 mb-2">{group.title}</h3>
                <p className="text-[#c9a962] text-sm mb-6">{group.subtitle}</p>
                <ul className="space-y-3">
                  {group.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-[#7a8599]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c9a962]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <button className="inline-flex items-center gap-3 text-[#c9a962] hover:text-[#d4b876] transition-colors">
              {t('home.learnAbout', language)}
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Global Tour */}
      <section className="py-32 px-6 bg-[#080c16]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <p className="text-[#c9a962] uppercase tracking-[0.2em] text-xs mb-4">
              {t('home.globalTour', language)}
            </p>
            <h2 className="text-3xl md:text-4xl font-extralight mb-4">
              {t('home.tourSubtitle', language)}
            </h2>
            <p className="text-[#7a8599] text-lg">
              {t('home.tourDesc', language)}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { status: t('home.upcoming', language), city: t('home.fukushima', language), date: t('home.june', language), desc: t('home.fukushimaDesc', language) },
              { status: t('home.planning', language), city: t('home.taiwan', language), date: t('home.november', language), desc: t('home.taiwanDesc', language) }
            ].map((tour, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="border border-[#1e2738] p-8"
              >
                <p className="text-[#c9a962] uppercase tracking-widest text-xs mb-4">{tour.status}</p>
                <h3 className="text-2xl font-light text-white/90 mb-2">{tour.city}</h3>
                <p className="text-[#c9a962] text-sm mb-4">{tour.date}</p>
                <p className="text-[#5a6577] text-sm mb-6">{tour.desc}</p>
                <button className="inline-flex items-center gap-2 text-[#c9a962] hover:text-[#d4b876] transition-colors text-sm">
                  {t('home.learnMore', language)}
                  <ArrowRight className="w-3 h-3" />
                </button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <button className="inline-flex items-center gap-3 bg-[#c9a962] text-[#0a0f1c] px-8 py-4 text-sm tracking-wide font-medium hover:bg-[#d4b876] transition-colors">
              {t('home.registerInterest', language)}
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#c9a962] uppercase tracking-[0.2em] text-xs mb-8">
              {t('home.phase', language)}
            </p>
            <p className="text-2xl md:text-3xl font-extralight text-[#c9a962] mb-8 italic">
              {t('home.phaseQuote', language)}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center gap-3 bg-[#c9a962] text-[#0a0f1c] px-8 py-4 text-sm tracking-wide font-medium hover:bg-[#d4b876] transition-colors">
                {t('home.requestMaterials', language)}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="inline-flex items-center justify-center gap-3 border-2 border-[#c9a962] text-[#c9a962] px-8 py-4 text-sm tracking-wide hover:bg-[#c9a962]/10 transition-colors">
                {t('home.scheduleSite', language)}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-[#1e2738]">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="text-white/90 font-light mb-4">AETHERLAND JAPAN</h3>
              <p className="text-[#5a6577] text-sm leading-relaxed">
                {t('home.footer', language)}
              </p>
            </div>
            <div>
              <p className="text-[#5a6577] uppercase tracking-widest text-xs mb-4">Address</p>
              <p className="text-white/80 text-sm">
                {t('home.address', language)}
              </p>
            </div>
          </div>
          <div className="border-t border-[#1e2738] pt-8 text-center">
            <p className="text-[#5a6577] text-sm">
              {t('home.copyright', language)}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

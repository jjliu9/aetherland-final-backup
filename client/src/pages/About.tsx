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
            <span className="text-[#7a8599] text-sm tracking-widest uppercase">{t('about.hero.tag', language)}</span>
            <h1 className="text-5xl md:text-6xl font-light mt-4 leading-tight">
              {t('about.hero.title', language)}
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
            {t('about.structure.tag', language)}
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
                <h3 className="text-2xl font-light mb-2">{t('about.structure.aetherland.title', language)}</h3>
                <p className="text-[#7a8599] text-sm">{t('about.structure.aetherland.subtitle', language)}</p>
              </div>
            </div>

            <p className="text-[#a0aab8] mb-8 leading-relaxed">
              {t('about.structure.aetherland.desc', language)}
            </p>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-[#c9a962] text-sm tracking-widest uppercase mb-4">{t('about.structure.aetherland.addressTitle', language)}</h4>
                <p className="text-[#7a8599] text-sm mb-2">{t('about.structure.aetherland.address1', language)}</p>
                <p className="text-[#7a8599] text-sm mb-4">{t('about.structure.aetherland.address2', language)}</p>
                <p className="text-[#7a8599] text-sm mb-4">{t('about.structure.aetherland.address3', language)}</p>
                <p className="text-[#7a8599] text-sm">
                  {t('about.structure.aetherland.addressFull', language)}
                </p>
              </div>

              <div>
                <h4 className="text-[#c9a962] text-sm tracking-widest uppercase mb-4">{t('about.structure.aetherland.activitiesTitle', language)}</h4>
                <ul className="space-y-2 text-[#7a8599] text-sm">
                  <li>• {t('about.structure.aetherland.activity1', language)}</li>
                  <li>• {t('about.structure.aetherland.activity2', language)}</li>
                  <li>• {t('about.structure.aetherland.activity3', language)}</li>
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
                <h3 className="text-2xl font-light mb-2">{t('about.structure.hollyway.title', language)}</h3>
                <p className="text-[#7a8599] text-sm">{t('about.structure.hollyway.subtitle', language)}</p>
              </div>
            </div>

            <p className="text-[#a0aab8] mb-8 leading-relaxed">
              {t('about.structure.hollyway.desc', language)}
            </p>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-[#c9a962] text-sm tracking-widest uppercase mb-4">{t('about.structure.hollyway.focusTitle', language)}</h4>
                <ul className="space-y-2 text-[#7a8599] text-sm">
                  <li>• {t('about.structure.hollyway.focus1', language)}</li>
                  <li>• {t('about.structure.hollyway.focus2', language)}</li>
                  <li>• {t('about.structure.hollyway.focus3', language)}</li>
                </ul>
              </div>

              <div>
                <h4 className="text-[#c9a962] text-sm tracking-widest uppercase mb-4">{t('about.structure.hollyway.positionTitle', language)}</h4>
                <p className="text-[#7a8599] text-sm italic mb-4">
                  {t('about.structure.hollyway.quote', language)}
                </p>
                <p className="text-[#7a8599] text-sm">
                  {t('about.structure.hollyway.note', language)}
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
            {t('about.values.tag', language)}
          </motion.h2>

          <p className="text-[#7a8599] text-sm tracking-widest uppercase mb-12">{t('about.values.subtitle', language)}</p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: t('about.values.v1.title', language),
                description: t('about.values.v1.desc', language)
              },
              {
                title: t('about.values.v2.title', language),
                description: t('about.values.v2.desc', language)
              },
              {
                title: t('about.values.v3.title', language),
                description: t('about.values.v3.desc', language)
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
            <h2 className="text-4xl font-light mb-6">{t('about.cta.title', language)}</h2>
            <p className="text-[#7a8599] mb-8">
              {t('about.cta.desc', language)}
            </p>
          </motion.div>

          <motion.button
            {...fadeInUp}
            className="px-8 py-4 border-2 border-[#c9a962] text-[#c9a962] hover:bg-[#c9a962] hover:text-[#0a0f1c] transition-all duration-300 font-light tracking-wide flex items-center gap-2 mx-auto"
          >
            {t('about.cta.button', language)} <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1e2738] py-12 px-6 mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h4 className="text-[#c9a962] text-sm tracking-widest uppercase mb-4">{t('nav.about', language)}</h4>
              <ul className="space-y-2 text-[#7a8599] text-sm">
                <li><a href="/about" className="hover:text-[#c9a962] transition-colors">{t('nav.about', language)}</a></li>
                <li><a href="/global-tour" className="hover:text-[#c9a962] transition-colors">{t('nav.tour', language)}</a></li>
                <li><a href="/solutions" className="hover:text-[#c9a962] transition-colors">{t('nav.solutions', language)}</a></li>
                <li><a href="/building" className="hover:text-[#c9a962] transition-colors">{t('nav.what', language)}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#c9a962] text-sm tracking-widest uppercase mb-4">{t('nav.governance', language)}</h4>
              <ul className="space-y-2 text-[#7a8599] text-sm">
                <li><a href="/governance" className="hover:text-[#c9a962] transition-colors">{t('nav.governance', language)}</a></li>
                <li><a href="/participation" className="hover:text-[#c9a962] transition-colors">{t('nav.participation', language)}</a></li>
                <li><a href="/participate" className="hover:text-[#c9a962] transition-colors">{t('nav.participate', language)} →</a></li>
              </ul>
            </div>

            <div>
              <p className="text-[#7a8599] text-sm">
                {t('home.address', language)}
              </p>
            </div>
          </div>

          <div className="border-t border-[#1e2738] pt-8 text-center text-[#7a8599] text-sm">
            <p>{t('home.copyright', language)}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

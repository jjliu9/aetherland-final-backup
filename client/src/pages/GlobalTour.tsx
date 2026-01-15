import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { t } from '@/components/translations';
import Navigation from '@/components/Navigation';

export default function GlobalTour() {
  const { language } = useLanguage();

  return (
    <div className="bg-[#0a0f1c] min-h-screen text-white pt-24">
      <Navigation />
      
      <div className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <p className="text-[#c9a962] uppercase tracking-[0.2em] text-sm mb-4">
            {t('tour.title', language)}
          </p>
          <h1 className="text-5xl md:text-6xl font-extralight mb-6">
            {t('tour.subtitle', language)}
          </h1>
          <p className="text-[#7a8599] text-xl max-w-2xl mx-auto font-light">
            {t('tour.desc', language)}
          </p>
        </motion.div>

        <div className="space-y-40">
          {/* Fukushima Section */}
          <section className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 text-[#c9a962] mb-4">
                <MapPin className="w-5 h-5" />
                <span className="tracking-widest uppercase text-sm">{t('tour.fukushima.title', language)}</span>
              </div>
              <h2 className="text-4xl font-light mb-6">{t('tour.fukushima.title', language)}</h2>
              <div className="flex items-center gap-3 text-[#7a8599] mb-8">
                <Calendar className="w-5 h-5" />
                <span>{t('tour.fukushima.date', language)}</span>
              </div>
              <p className="text-[#7a8599] text-lg mb-8 font-light leading-relaxed">
                {t('tour.fukushima.desc', language)}
              </p>
              
              <div className="bg-[#0d1425] border border-[#1e2738] p-8 rounded-sm mb-8">
                <h3 className="text-[#c9a962] text-lg mb-6 font-light">{t('tour.fukushima.advantageTitle', language)}</h3>
                <ul className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <li key={i} className="flex gap-3 text-[#7a8599] font-light text-sm">
                      <CheckCircle2 className="w-5 h-5 text-[#c9a962] shrink-0" />
                      <span>{t(`tour.fukushima.advantage${i}`, language)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a 
                href="https://www.youtube.com/watch?v=aor36Apepk4" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#c9a962] hover:underline"
              >
                {t('building.videoProduction', language)} <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] overflow-hidden border border-[#1e2738] shadow-2xl">
                <img 
                  src="/assets/images/fukushima.jpg" 
                  alt="Fukushima Robot Test Field" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 border-r border-b border-[#c9a962]/30 -z-10" />
            </motion.div>
          </section>

          {/* Taiwan Section */}
          <section className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="order-2 md:order-1 relative"
            >
              <div className="aspect-[4/3] overflow-hidden border border-[#1e2738] shadow-2xl">
                <img 
                  src="/assets/images/kaohsiung.jpg" 
                  alt="Kaohsiung KW2" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -top-6 -left-6 w-48 h-48 border-l border-t border-[#c9a962]/30 -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <div className="flex items-center gap-3 text-[#c9a962] mb-4">
                <MapPin className="w-5 h-5" />
                <span className="tracking-widest uppercase text-sm">{t('tour.taiwan.location', language)}</span>
              </div>
              <h2 className="text-4xl font-light mb-6">{t('tour.taiwan.title', language)}</h2>
              <div className="flex items-center gap-3 text-[#7a8599] mb-8">
                <Calendar className="w-5 h-5" />
                <span>{t('tour.taiwan.date', language)}</span>
              </div>
              
              <div className="space-y-6 mb-8">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-start gap-4 group">
                    <div className="w-1 h-12 bg-[#1e2738] group-hover:bg-[#c9a962] transition-colors shrink-0" />
                    <p className="text-[#7a8599] font-light leading-relaxed">
                      {t(`tour.taiwan.focus${i}`, language)}
                    </p>
                  </div>
                ))}
              </div>

              <a 
                href="https://www.youtube.com/watch?v=VsZD29BCVBA" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#c9a962] hover:underline"
              >
                {t('building.videoProduct', language)} <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          </section>
        </div>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-40 text-center border-t border-[#1e2738] pt-20"
        >
          <h2 className="text-3xl font-light mb-6">{t('tour.cta', language)}</h2>
          <p className="text-[#7a8599] mb-10 max-w-xl mx-auto font-light">
            {t('tour.ctaDesc', language)}
          </p>
          <button className="inline-flex items-center justify-center gap-3 bg-[#c9a962] text-[#0a0f1c] px-10 py-4 text-sm tracking-widest font-medium hover:bg-[#d4b876] transition-all">
            {t('home.registerInterest', language)}
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.section>
      </div>
    </div>
  );
}

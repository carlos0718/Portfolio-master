import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bot, Check, Code2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { professionalData } from '../../data/professionalData';
import { useLanguage } from '../../context/LanguageContext';
import { SpotlightCard } from '../common/SpotlightCard';

const SERVICE_ICONS = {
  'full-stack-development': Code2,
  'ai-integration': Bot
};

function ServiceDetails({ service, lang }) {
  return (
    <>
      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{service.description[lang]}</p>
      <ul
        className={`mt-5 grid gap-2.5 ${service.featured ? 'sm:grid-cols-2' : 'grid-cols-1'}`}
      >
        {service.highlights[lang].map((highlight) => (
          <li key={highlight} className="flex items-start gap-2 text-sm text-zinc-300">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {service.chips.map((chip) => (
          <span
            key={chip}
            className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
          >
            {chip}
          </span>
        ))}
      </div>
    </>
  );
}

function ServiceCta({ service, lang, t }) {
  const isExternal = Boolean(service.url);
  const href = isExternal
    ? service.url
    : `${professionalData.personal.whatsappUrl}?text=${encodeURIComponent(
        service.whatsappMessage[lang]
      )}`;
  const label = isExternal ? t.services.visitCta : t.services.whatsappCta;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${service.name[lang]} (${t.services.opensInNewTab})`}
      className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all sm:w-fit ${
        isExternal
          ? 'bg-zinc-100 text-zinc-950 hover:bg-cyan-300'
          : 'border border-white/10 bg-white/[0.04] text-zinc-100 hover:border-cyan-400/40 hover:bg-white/[0.08]'
      }`}
    >
      {!isExternal && <FaWhatsapp className="h-4 w-4 text-emerald-400" aria-hidden="true" />}
      <span>{label}</span>
      {isExternal && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
    </a>
  );
}

export function ServicesSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="services" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-cyan-300">
            {t.services.badge}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.services.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {t.services.subtitle}
          </p>
        </div>

        {/* Featured service spans the full row; the rest sit side by side from md */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {professionalData.services.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] || Code2;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={service.featured ? 'md:col-span-2' : ''}
              >
                {service.featured ? (
                  <SpotlightCard className="grid h-full items-center gap-6 p-6 lg:grid-cols-2 lg:gap-10 lg:p-8">
                    <img
                      src={service.image}
                      alt={t.services.imageAlt.replace('{name}', service.name[lang])}
                      width={1200}
                      height={630}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full rounded-xl border border-white/10"
                    />
                    <div>
                      <span className="inline-block rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                        {t.services.featuredBadge}
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                        {service.name[lang]}
                      </h3>
                      <ServiceDetails service={service} lang={lang} />
                      <ServiceCta service={service} lang={lang} t={t} />
                    </div>
                  </SpotlightCard>
                ) : (
                  <SpotlightCard className="flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                        {service.name[lang]}
                      </h3>
                      <ServiceDetails service={service} lang={lang} />
                    </div>
                    <ServiceCta service={service} lang={lang} t={t} />
                  </SpotlightCard>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Award, ShieldCheck, Terminal, Cpu, BarChart3, ExternalLink } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

export const CertificationsSection: React.FC = () => {
  const getCertIcon = (icon: string) => {
    const cls = 'w-5 h-5 text-[var(--accent-gold)]';
    switch (icon) {
      case 'code_blocks':
        return <Award className={cls} />;
      case 'terminal':
        return <Terminal className={cls} />;
      case 'memory':
        return <Cpu className={cls} />;
      case 'bar_chart':
        return <BarChart3 className={cls} />;
      default:
        return <Award className={cls} />;
    }
  };

  return (
    <section
      id="certifications"
      className="relative z-10 py-16 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs font-semibold text-[var(--accent-gold)] tracking-[0.16em] uppercase">
            05 · Credentials &amp; Certifications
          </span>
          <div className="luxury-gold-rule flex-1" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {CERTIFICATIONS.map((cert, idx) => {
            const colSpanClass =
              cert.span === 'col-8'
                ? 'lg:col-span-8'
                : cert.span === 'col-4'
                  ? 'lg:col-span-4'
                  : 'lg:col-span-6';

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.36, delay: idx * 0.04, ease: EASE }}
                whileHover={{ y: -3 }}
                className={`${colSpanClass} luxury-card rounded-2xl p-6 flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl luxury-recessed shrink-0">
                        {getCertIcon(cert.icon)}
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-[var(--text-primary)] tracking-tight">
                          {cert.title}
                        </h3>
                        <p className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
                          {cert.issuer} · Issued {cert.issued}
                        </p>
                      </div>
                    </div>

                    <ShieldCheck className="w-4 h-4 text-[var(--status-emerald)] shrink-0" />
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                  <div className="flex flex-wrap gap-2">
                    {cert.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 text-[11px] font-mono rounded-md luxury-chip"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-[var(--accent-gold)] hover:underline"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

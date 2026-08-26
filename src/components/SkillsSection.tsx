import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Cpu, Terminal, Layers, Database, Code2, Check, Sparkles, Filter } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const getCategoryIcon = (icon: string) => {
    switch (icon) {
      case 'memory':
        return <Cpu className="w-5 h-5 text-[#89ceff]" />;
      case 'code_blocks':
        return <Code2 className="w-5 h-5 text-amber-400" />;
      case 'dns':
        return <Layers className="w-5 h-5 text-[#0EA5E9]" />;
      case 'database':
        return <Database className="w-5 h-5 text-purple-400" />;
      default:
        return <Terminal className="w-5 h-5 text-slate-300" />;
    }
  };

  return (
    <section id="skills" className="relative z-10 py-16 border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#89ceff] tracking-wider uppercase">
              02. TECHNICAL_ARSENAL
            </span>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">// Skills & Stack</span>
          </div>
          <div className="h-px bg-[#1E293B] flex-1"></div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const isLarge = cat.span === 'col-8';
            const colSpanClass = isLarge ? 'lg:col-span-8' : cat.span === 'col-4' ? 'lg:col-span-4' : 'lg:col-span-6';

            return (
              <div
                key={idx}
                className={`${colSpanClass} card-surface rounded-xl p-6 border border-[#1E293B] flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#0A0A0B] border border-[#1E293B]">
                        {getCategoryIcon(cat.icon)}
                      </div>
                      <h3 className="text-base font-semibold text-white tracking-tight">
                        {cat.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] text-slate-500">[{cat.skills.length} MODULES]</span>
                  </div>

                  {cat.description && (
                    <p className="text-xs text-slate-400 font-sans leading-relaxed">
                      {cat.description}
                    </p>
                  )}
                </div>

                {/* Chips Grid */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {cat.skills.map((skill, sIdx) => {
                    const isSelected = selectedTag === skill;
                    return (
                      <button
                        key={sIdx}
                        onClick={() => setSelectedTag(isSelected ? null : skill)}
                        className={`px-3 py-1.5 rounded text-xs font-mono transition-all flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-[#0EA5E9] text-white border border-[#38bdf8] shadow-md'
                            : 'bg-[#1E293B]/60 text-slate-300 border border-slate-700/50 hover:border-[#0EA5E9]/60 hover:text-white'
                        }`}
                      >
                        <span className="text-[#89ceff] text-[10px]">•</span>
                        <span>{skill}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Architecture Micro-Snippet Preview */}
        <div className="p-5 rounded-xl bg-[#111113] border border-[#1E293B] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#1E293B]">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <span className="text-[#0EA5E9] font-bold">@Service</span>
              <span className="text-white">ShopKartBookingEngine.java</span>
            </div>
            <span className="text-[11px] font-mono text-emerald-400">Compiled with OpenJDK 21 LTS</span>
          </div>
          <pre className="text-xs font-mono text-slate-300 overflow-x-auto p-3 bg-[#0A0A0B] rounded border border-slate-900 leading-relaxed">
{`@Transactional
public BookingResponse processReservation(BookingRequest request) {
    Shop shop = shopRepository.findByIdAndActive(request.getShopId())
        .orElseThrow(() -> new ResourceNotFoundException("Shop unavailable"));
    
    // Verify slot capacity and apply dynamic promotions
    BigDecimal finalAmount = offerEngine.calculateDiscount(shop, request.getServiceTier());
    Order order = orderRepository.save(new Order(request, finalAmount, OrderStatus.CONFIRMED));
    return new BookingResponse(order.getId(), order.getStatus(), finalAmount);
}`}
          </pre>
        </div>
      </div>
    </section>
  );
};

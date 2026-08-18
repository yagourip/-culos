import React from 'react';
import { Star, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/catalog';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="avaliacoes" className="py-16 bg-[#F9F7F2] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-orange-700 block mb-2">
            Reputação & Experiência
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] tracking-tight">
            Depoimentos de Clientes
          </h2>
          <p className="text-xs sm:text-sm text-[#1A1A1A]/70 mt-2">
            Mais de 15.000 clientes atendidos com nota 4.9 nas plataformas e laboratório próprio.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CUSTOMER_REVIEWS.map((review) => (
            <div 
              key={review.id}
              className="p-6 bg-white border border-[#1A1A1A]/20 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Platform badge & Stars */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>

                  <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 border border-[#1A1A1A]/20 bg-[#EFECE6] text-[#1A1A1A]">
                    {review.verifiedPlatform}
                  </span>
                </div>

                {/* Comment text in serif italic */}
                <p className="text-xs text-[#1A1A1A]/80 leading-relaxed font-serif italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Author & Item */}
              <div className="pt-4 mt-4 border-t border-[#1A1A1A]/10">
                <div className="flex items-center gap-3">
                  <img 
                    src={review.avatar} 
                    alt={review.name}
                    className="w-9 h-9 object-cover border border-[#1A1A1A]/20"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-[#1A1A1A] flex items-center gap-1">
                      {review.name}
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    </h4>
                    <p className="text-[10px] text-[#1A1A1A]/50">{review.city} • {review.date}</p>
                    <p className="text-[10px] font-medium text-orange-800 line-clamp-1 mt-0.5">
                      {review.itemPurchased}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

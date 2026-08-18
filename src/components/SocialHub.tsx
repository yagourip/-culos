import React from 'react';
import { 
  Instagram, 
  Facebook, 
  Heart, 
  MessageSquare, 
  ExternalLink, 
  Sparkles,
  CheckCircle2,
  Users
} from 'lucide-react';
import { SOCIAL_POSTS, STORE_INFO } from '../data/catalog';

export const SocialHub: React.FC = () => {
  return (
    <section id="redes-sociais" className="py-16 bg-[#EFECE6] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-[#1A1A1A]/10 pb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-orange-700 block mb-2">
              Comunidade & Tendências
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] tracking-tight">
              Siga Nossas Redes Sociais
            </h2>
            <p className="text-xs sm:text-sm text-[#1A1A1A]/70 max-w-xl mt-2">
              Acompanhe lançamentos de modelos, antes e depois de restaurações de óculos no laboratório e dicas de estilo.
            </p>
          </div>

          {/* Social CTAs Boxed */}
          <div className="flex items-center gap-3">
            <a
              id="social-hub-btn-instagram"
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#1A1A1A] bg-[#1A1A1A] text-white hover:bg-orange-700 hover:border-orange-700 transition-colors uppercase text-xs tracking-widest font-bold"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>

            <a
              id="social-hub-btn-facebook"
              href={STORE_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#1A1A1A] bg-white text-[#1A1A1A] hover:bg-blue-800 hover:border-blue-800 hover:text-white transition-colors uppercase text-xs tracking-widest font-bold"
            >
              <Facebook className="w-4 h-4" />
              <span>Facebook</span>
            </a>
          </div>
        </div>

        {/* 4 Editorial Feed Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SOCIAL_POSTS.map((post) => (
            <a
              key={post.id}
              id={`social-post-${post.id}`}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#F9F7F2] border border-[#1A1A1A]/20 overflow-hidden flex flex-col justify-between hover:border-[#1A1A1A] transition-colors"
            >
              {/* Photo Box */}
              <div className="relative aspect-square overflow-hidden bg-slate-200 border-b border-[#1A1A1A]/10">
                <img 
                  src={post.imageUrl} 
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />

                <span className="absolute top-3 left-3 bg-[#1A1A1A] text-white text-[9px] uppercase tracking-widest font-bold px-2 py-0.5">
                  {post.platform}
                </span>
              </div>

              {/* Caption & Stats */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-xs text-[#1A1A1A]/80 leading-relaxed font-sans line-clamp-3">
                  {post.caption}
                </p>

                <div className="pt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between text-[11px] text-[#1A1A1A]/60 font-semibold">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-rose-500" />
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-[#1A1A1A]/50" />
                      {post.comments}
                    </span>
                  </div>

                  <span className="text-[10px] uppercase tracking-wider text-orange-700 font-bold group-hover:underline">
                    Ver Post →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

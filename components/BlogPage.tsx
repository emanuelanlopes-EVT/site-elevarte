import React from 'react';
import { useReveal } from './useReveal';
import { POSTS as posts } from '../site';

const BlogPage: React.FC = () => {
  useReveal();

  return (
    <main className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="reveal reveal-up text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] font-black mb-6 block" style={{ color: '#848cf7' }}>Blog</span>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
            Conteúdo que<br />
            <span style={{ background: 'linear-gradient(135deg,#fff 0%,#848cf7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>faz sua marca pensar</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Estratégia, tráfego pago, dados e crescimento — sem enrolação, direto ao ponto.
          </p>
        </div>

        <div className="reveal grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <a key={p.slug} href={`/blog/${p.slug}/`}
              className="card-hover text-left glass rounded-3xl p-8 border border-white/8 hover:border-[#848cf7]/40 transition-all duration-300 flex flex-col">
              <span className="text-[9px] uppercase tracking-[0.2em] font-black mb-4" style={{ color: '#848cf7' }}>{p.tag} · {p.date}</span>
              <h2 className="text-xl font-black text-white mb-3">{p.title}</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">{p.excerpt}</p>
              <span className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest" style={{ color: '#848cf7' }}>
                Ler artigo
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
};

export default BlogPage;

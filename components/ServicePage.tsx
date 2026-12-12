import React from 'react';
import { useReveal } from './useReveal';
import { ServiceDetail, SERVICES, SITE, waLink } from '../site';

const accentText: React.CSSProperties = {
  background: 'linear-gradient(135deg,#fff 0%,#848cf7 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const ServicePage: React.FC<{ service: ServiceDetail }> = ({ service: s }) => {
  useReveal();
  const others = SERVICES.filter((o) => o.slug !== s.slug);

  return (
    <main className="pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <nav aria-label="Você está em" className="text-[11px] uppercase tracking-widest text-gray-500 font-semibold mb-10">
          <a href="/" className="hover:text-white">Início</a>
          <span className="mx-2">/</span>
          <a href="/#services" className="hover:text-white">Serviços</a>
          <span className="mx-2">/</span>
          <span className="text-gray-300">{s.title}</span>
        </nav>

        <header className="reveal reveal-up mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] font-black mb-6 block" style={{ color: '#848cf7' }}>
            {s.icon} Serviço {s.number}
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
            <span style={accentText}>{s.headline}</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl leading-relaxed">{s.intro}</p>
          <div className="flex flex-wrap gap-2 mt-8">
            {s.tags.map((tag) => (
              <span key={tag} className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400">
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {s.sections.map((sec) => (
            <section key={sec.title} className="reveal reveal-up glass rounded-3xl p-8 border border-white/8">
              <h2 className="text-xl font-black text-white mb-4">{sec.title}</h2>
              <p className="text-gray-400 text-sm leading-relaxed">{sec.text}</p>
            </section>
          ))}
        </div>

        <section className="reveal reveal-up glass rounded-3xl p-8 md:p-12 border border-white/8 mb-16">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-6">O que está incluído</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {s.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-3 text-gray-300">
                <span className="text-indigo-400 mt-0.5" aria-hidden="true">✦</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="reveal reveal-up mb-16">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-8">Perguntas frequentes</h2>
          <div className="space-y-4">
            {s.faq.map((f) => (
              <details key={f.q} className="glass rounded-2xl p-6 border border-white/8 group" open>
                <summary className="cursor-pointer text-white font-bold list-none flex justify-between gap-4">
                  <h3 className="text-base font-bold">{f.q}</h3>
                  <span className="text-indigo-400 group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                </summary>
                <p className="text-gray-400 text-sm leading-relaxed mt-4">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="reveal reveal-scale text-center glass rounded-3xl p-10 md:p-14 border border-[#848cf7]/20 mb-16" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(132,140,247,0.04))' }}>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Vamos conversar sobre {s.title.toLowerCase()}?</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">
            Atendemos empresas de {SITE.areaServed.join(', ')} e região. O primeiro diagnóstico é sem compromisso.
          </p>
          <a
            href={waLink(`Olá! Vim pelo site e quero saber mais sobre ${s.title}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_40px_rgba(132,140,247,0.5)]"
            style={{ background: 'linear-gradient(135deg, #6366f1, #848cf7)' }}
          >
            Falar no WhatsApp
          </a>
        </div>

        <section>
          <h2 className="text-[10px] uppercase tracking-[0.3em] font-black text-gray-500 mb-6">Outros serviços</h2>
          <ul className="flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <a href={`/servicos/${o.slug}/`} className="inline-block px-5 py-3 rounded-full glass border border-white/10 text-sm text-gray-300 hover:text-white hover:border-indigo-400/40 transition-colors">
                  {o.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
};

export default ServicePage;

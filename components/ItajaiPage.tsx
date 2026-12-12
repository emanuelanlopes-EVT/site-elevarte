import React from 'react';
import { useReveal } from './useReveal';
import { SERVICES, SITE, waLink } from '../site';

const accentText: React.CSSProperties = {
  background: 'linear-gradient(135deg,#fff 0%,#848cf7 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const reasons = [
  {
    title: 'Conhecemos o mercado da região',
    text: 'Itajaí tem uma economia própria: porto, comércio exterior, construção civil, mercado imobiliário do litoral, serviços e um varejo forte. Estratégia para quem vende aqui precisa levar isso em conta.',
  },
  {
    title: 'Atendimento próximo',
    text: 'Reuniões presenciais em Itajaí, Balneário Camboriú e Navegantes quando fizer sentido, e acompanhamento online no dia a dia. Você fala com quem cuida da sua conta.',
  },
  {
    title: 'Estratégia antes da execução',
    text: 'Todo projeto começa com diagnóstico: público, concorrência, oferta e metas. Só depois definimos canais, verba e conteúdo.',
  },
  {
    title: 'Resultado medido',
    text: 'Relatórios com o que importa para o negócio — custo por lead, custo de aquisição e retorno sobre o investimento —, não só curtidas e alcance.',
  },
];

const faq = [
  {
    q: 'Quanto custa uma agência de marketing em Itajaí?',
    a: 'Depende do escopo: só social media, só tráfego pago ou uma operação completa. Na Elevarte os planos são proporcionais ao momento da empresa, com contrato mínimo de 3 meses — o tempo necessário para a estratégia gerar resultados consistentes.',
  },
  {
    q: 'A Elevarte atende só Itajaí?',
    a: `Nossa base é em Itajaí, e atendemos com frequência empresas de ${SITE.areaServed.join(', ')}. Também atendemos clientes de outras cidades de forma online.`,
  },
  {
    q: 'Vocês ajudam minha empresa a aparecer no Google Maps?',
    a: 'Sim. Otimizamos o Perfil da Empresa no Google (Google Meu Negócio) e o site para buscas locais, como "perto de mim" ou o nome do serviço com a cidade.',
  },
];

const ItajaiPage: React.FC = () => {
  useReveal();

  return (
    <main className="pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <header className="reveal reveal-up text-center mb-20">
          <span className="text-[10px] uppercase tracking-[0.3em] font-black mb-6 block" style={{ color: '#848cf7' }}>
            {SITE.city} · {SITE.stateName}
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
            Agência de marketing<br />
            <span style={accentText}>em Itajaí (SC)</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            A Elevarte é uma agência 360° de marketing digital de Itajaí. Cuidamos de tráfego pago, redes sociais, branding e SEO para empresas de Itajaí, Balneário Camboriú, Navegantes e região que querem crescer com estratégia — e não só postar por postar.
          </p>
        </header>

        <section className="mb-20">
          <h2 className="reveal reveal-up text-3xl md:text-4xl font-black text-white mb-10 text-center">Por que escolher uma agência de Itajaí</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasons.map((r) => (
              <div key={r.title} className="reveal reveal-up glass rounded-3xl p-8 border border-white/8">
                <h3 className="text-xl font-black text-white mb-3">{r.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="reveal reveal-up text-3xl md:text-4xl font-black text-white mb-10 text-center">Serviços de marketing em Itajaí</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((s) => (
              <a key={s.slug} href={`/servicos/${s.slug}/`} className="reveal reveal-scale glass rounded-2xl p-7 card-hover border border-white/5 hover:border-indigo-500/20 block">
                <span className="text-2xl text-indigo-400" aria-hidden="true">{s.icon}</span>
                <h3 className="text-lg font-black text-white mt-4 mb-3">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="reveal reveal-up text-3xl md:text-4xl font-black text-white mb-8">Perguntas frequentes</h2>
          <div className="space-y-4">
            {faq.map((f) => (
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

        <div className="reveal reveal-scale text-center glass rounded-3xl p-10 md:p-14 border border-[#848cf7]/20" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(132,140,247,0.04))' }}>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Sua empresa é de Itajaí ou região?</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">Conte o momento do seu negócio. O primeiro diagnóstico é uma conversa sem compromisso.</p>
          <a
            href={waLink('Olá! Vi o site da Elevarte e quero conversar sobre o marketing da minha empresa.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_40px_rgba(132,140,247,0.5)]"
            style={{ background: 'linear-gradient(135deg, #6366f1, #848cf7)' }}
          >
            Falar no WhatsApp: {SITE.phone}
          </a>
        </div>
      </div>
    </main>
  );
};

export const ITAJAI_FAQ = faq;
export default ItajaiPage;

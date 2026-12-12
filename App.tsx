import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Cursor from './components/Cursor';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import AIPlanner from './components/AIPlanner';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import ExtraServices from './components/ExtraServices';
import Contact from './components/Contact';
import SobrePage from './components/SobrePage';
import CasesPage from './components/CasesPage';
import BlogPage from './components/BlogPage';
import BlogPostPage from './components/BlogPostPage';
import ServicePage from './components/ServicePage';
import ItajaiPage from './components/ItajaiPage';
import NotFoundPage from './components/NotFoundPage';
import { SITE, SERVICES, POSTS, normalizePath } from './site';

const Home: React.FC = () => (
  <main>
    <Hero />

    <About />

    <div className="bg-[#050505]">
      <Services />
    </div>

    <Portfolio />

    <HowItWorks />

    <Pricing />

    <ExtraServices />

    <div className="relative">
      <div className="absolute inset-0 bg-indigo-600/5 blur-[100px] -z-10 pointer-events-none"></div>
      <AIPlanner />
    </div>

    <Contact />
  </main>
);

function renderRoute(path: string) {
  if (path === '/') return <Home />;
  if (path === '/sobre/') return <SobrePage />;
  if (path === '/cases/') return <CasesPage />;
  if (path === '/blog/') return <BlogPage />;
  if (path === '/agencia-de-marketing-itajai/') return <ItajaiPage />;

  const service = SERVICES.find((s) => path === `/servicos/${s.slug}/`);
  if (service) return <ServicePage service={service} />;

  const post = POSTS.find((p) => path === `/blog/${p.slug}/`);
  if (post) return <BlogPostPage post={post} />;

  return <NotFoundPage />;
}

const App: React.FC<{ path: string }> = ({ path: rawPath }) => {
  const path = normalizePath(rawPath);
  const [progress, setProgress] = useState(0);

  // Na home, links como /#contact rolam até a seção.
  useEffect(() => {
    if (path !== '/') return;
    const scrollToHash = () => {
      const id = window.location.hash.replace(/^#\/?/, '');
      if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60);
    };
    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);
    return () => window.removeEventListener('hashchange', scrollToHash);
  }, [path]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const total = document.body.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <Cursor />
      <div
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-indigo-600 via-indigo-400 to-white z-[9998] transition-all duration-100"
        style={{ width: `${progress}%` }}
      />
      <Navbar />

      {renderRoute(path)}

      <footer className="py-20 border-t border-white/5 px-6 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-1">
              <a href="/" className="flex items-center gap-3 mb-6" aria-label="Agência Elevarte — página inicial">
                <img src="/imagens/logo.png.png" alt="Elevarte" width={40} height={40} className="h-10 w-auto object-contain" />
                <img src="/imagens/woodmark.png.png" alt="" width={120} height={28} className="h-7 w-auto object-contain" />
              </a>
              <p className="text-gray-500 text-sm max-w-sm leading-relaxed font-light">
                Agência 360º de marketing em {SITE.city} ({SITE.state}), focada em posicionamento, crescimento e vendas. A estratégia vem antes da execução.
              </p>
              <address className="not-italic text-gray-500 text-sm mt-6 space-y-1">
                <div>{SITE.city} · {SITE.stateName}</div>
                <div><a href={SITE.whatsapp} className="hover:text-indigo-400 transition-colors">{SITE.phone}</a></div>
                <div><a href={`mailto:${SITE.email}`} className="hover:text-indigo-400 transition-colors">{SITE.email}</a></div>
              </address>
            </div>

            <div>
              <h2 className="text-[10px] uppercase tracking-[0.3em] font-black text-white mb-6">Serviços</h2>
              <ul className="space-y-4 text-sm text-gray-500 font-medium">
                {SERVICES.map((s) => (
                  <li key={s.slug}><a href={`/servicos/${s.slug}/`} className="hover:text-indigo-400 transition-colors">{s.title}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[10px] uppercase tracking-[0.3em] font-black text-white mb-6">Institucional</h2>
              <ul className="space-y-4 text-sm text-gray-500 font-medium">
                <li><a href="/sobre/" className="hover:text-indigo-400 transition-colors">Quem Somos</a></li>
                <li><a href="/agencia-de-marketing-itajai/" className="hover:text-indigo-400 transition-colors">Agência de marketing em Itajaí</a></li>
                <li><a href="/blog/" className="hover:text-indigo-400 transition-colors">Blog</a></li>
                <li><a href="/#ai-planner" className="hover:text-indigo-400 transition-colors">IA Planner</a></li>
              </ul>
            </div>

            <div>
              <h2 className="text-[10px] uppercase tracking-[0.3em] font-black text-white mb-6">Contato</h2>
              <ul className="space-y-4 text-sm text-gray-500 font-medium">
                <li><a href="/#contact" className="hover:text-indigo-400 transition-colors">Consultoria</a></li>
                <li><a href={SITE.whatsapp} className="hover:text-indigo-400 transition-colors">WhatsApp</a></li>
                <li><a href={SITE.instagram} className="hover:text-indigo-400 transition-colors">Instagram</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/5 text-[10px] uppercase tracking-widest font-bold text-gray-500">
            <div>© {new Date().getFullYear()} ELEVARTE AGÊNCIA 360 · {SITE.city.toUpperCase()}/{SITE.state}. Todos os direitos reservados.</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

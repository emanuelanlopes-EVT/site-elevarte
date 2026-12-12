import React from 'react';
import { BlogPost, POSTS, waLink } from '../site';

export const renderBody = (body: string) =>
  body.split('\n').map((line, i) => (
    <p key={i} className={line.trim() === '' ? 'h-3' : 'text-gray-400 leading-relaxed mb-4'}>
      {line.split('**').map((part, j) => (j % 2 === 1 ? <strong key={j} className="text-white">{part}</strong> : <span key={j}>{part}</span>))}
    </p>
  ));

const BlogPostPage: React.FC<{ post: BlogPost }> = ({ post: p }) => {
  const others = POSTS.filter((o) => o.slug !== p.slug);

  return (
    <main className="pt-32 pb-20 px-6">
      <article className="max-w-3xl mx-auto">
        <a href="/blog/" className="text-sm text-gray-400 hover:text-white mb-8 inline-flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Voltar para o blog
        </a>
        <span className="block text-[10px] uppercase tracking-[0.25em] font-black" style={{ color: '#848cf7' }}>{p.tag} · {p.date}</span>
        <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mt-3 mb-8">{p.title}</h1>
        <div className="text-base">{renderBody(p.body)}</div>

        <div className="mt-12 glass rounded-3xl p-8 border border-[#848cf7]/20 text-center">
          <h2 className="text-2xl font-black text-white mb-3">Quer aplicar isso no seu negócio?</h2>
          <p className="text-gray-400 mb-6">A Elevarte é uma agência de marketing em Itajaí (SC). Conte o seu momento e montamos a estratégia com você.</p>
          <a
            href={waLink(`Olá! Li o artigo "${p.title}" e quero conversar.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white text-sm font-bold uppercase tracking-widest"
            style={{ background: 'linear-gradient(135deg, #6366f1, #848cf7)' }}
          >
            Falar com um estrategista
          </a>
        </div>

        {others.length > 0 && (
          <section className="mt-16">
            <h2 className="text-[10px] uppercase tracking-[0.3em] font-black text-gray-500 mb-6">Leia também</h2>
            <ul className="space-y-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <a href={`/blog/${o.slug}/`} className="text-white font-bold hover:text-indigo-300 transition-colors">{o.title}</a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
};

export default BlogPostPage;

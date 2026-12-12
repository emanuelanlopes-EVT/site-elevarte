import React from 'react';

const NotFoundPage: React.FC = () => (
  <main className="pt-40 pb-32 px-6 text-center">
    <span className="text-[10px] uppercase tracking-[0.3em] font-black mb-6 block" style={{ color: '#848cf7' }}>Erro 404</span>
    <h1 className="text-4xl md:text-6xl font-black text-white mb-6">Página não encontrada</h1>
    <p className="text-gray-400 mb-10">O endereço que você acessou não existe ou mudou de lugar.</p>
    <a href="/" className="inline-flex px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold uppercase tracking-widest">
      Voltar para o início
    </a>
  </main>
);

export default NotFoundPage;

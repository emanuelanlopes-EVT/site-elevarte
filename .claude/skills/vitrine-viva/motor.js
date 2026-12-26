// Biblioteca de movimentos. Tudo entra numa timeline pausada, renderizada quadro a quadro.
const tl = gsap.timeline({paused:true}), cues = [];
const $ = s => document.querySelector(s), som = (t,tipo) => cues.push([t,tipo]);
// Palavras: <h1 data-w="0,.2,.5"> = segundo de cada palavra, relativo a t
function palavras(sel,t){ const e=$(sel), ts=(e.dataset.w||'').split(',').map(Number);
  e.innerHTML=e.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');
  e.querySelectorAll('.w').forEach((w,i)=>tl.fromTo(w,{opacity:0,filter:'blur(14px)',x:18},
    {opacity:1,filter:'blur(0px)',x:0,duration:.32,ease:'power3.out'},t+(isNaN(ts[i])||!e.dataset.w?i*.18:ts[i]))); }
const some=(sel,t,d=.3)=>tl.to(sel,{opacity:0,duration:d,ease:'power1.in'},t);
const mostra=(sel,t)=>tl.set(sel,{visibility:'visible'},t), esconde=(sel,t)=>tl.set(sel,{visibility:'hidden'},t);
// Título que sobe por trás de uma máscara (.masc com overflow:hidden)
const sobe=(sel,t,d=.7)=>tl.fromTo(sel,{yPercent:110},{yPercent:0,duration:d,ease:'power4.out'},t);
// Foto cheia -> card
function encolhe(sel,t,r,d=.65){ som(t,'whoosh');
  tl.fromTo(sel,{left:0,top:0,width:1080,height:1920,borderRadius:0},{...r,borderRadius:34,duration:d,ease:'expo.inOut'},t);
  tl.fromTo(sel,{filter:'blur(0px)'},{filter:'blur(5px)',duration:d*.45,ease:'power1.in'},t).to(sel,{filter:'blur(0px)',duration:d*.55},t+d*.45); }
// Card entra de lado com desfoque; de = -1 esquerda, 1 direita
function entra(sel,t,de){ som(t,'pop'); tl.fromTo(sel,{x:de*900,filter:'blur(18px)',opacity:0},{x:0,opacity:1,filter:'blur(0px)',duration:.6,ease:'expo.out'},t); }
function contador(sel,t,fim,{antes='',depois='',d=.55}={}){ const o={v:0},e=$(sel); som(t,'tick');
  tl.fromTo(e,{opacity:0,filter:'blur(12px)'},{opacity:1,filter:'blur(0px)',duration:d,ease:'power2.in'},t);
  tl.fromTo(o,{v:0},{v:fim,duration:d+.1,ease:'power2.out',onUpdate:()=>e.textContent=antes+Math.round(o.v).toLocaleString('pt-BR')+depois},t); }
// Cortina: cruza a tela; troque a cena em t+d/2, quando tudo está coberto
function cortina(sel,t,d=.4){ som(t,'whoosh'); tl.set(sel,{visibility:'visible'},t).fromTo(sel,{x:-2700},{x:1500,duration:d,ease:'none'},t).set(sel,{visibility:'hidden'},t+d); }
function plano(sel,t,d=.4){ som(t,'whoosh'); tl.fromTo(sel,{y:2300,rotation:-5},{y:0,rotation:0,duration:d,ease:'power2.inOut'},t); }
function mosaico(sel,t,passo=.08){ document.querySelectorAll(sel).forEach((b,i)=>{ if(i%2==0)som(t+i*passo,'pop');
  tl.fromTo(b,{opacity:0,filter:'blur(16px)',x:(i%3-1)*110,y:50,scale:1.12},{opacity:1,filter:'blur(0px)',x:0,y:0,scale:1,duration:.5,ease:'expo.out'},t+i*passo); }); }
// Zoom através do bloco central de .mosaico
function atravessa(sel,t,esc=7.5,d=.45){ som(t,'boom'); tl.to(sel,{scale:esc,duration:d,ease:'power3.in'},t); }

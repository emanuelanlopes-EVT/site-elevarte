// node render.js cena.html saida.mp4 [--voz a.wav] [--musica b.mp3]
const {chromium}=require('playwright'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync:x}=require('child_process');
const [,,html,out,...r]=process.argv,opt=k=>{const i=r.indexOf(k);return i<0?null:r[i+1]};
(async()=>{const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'motion-')),b=await chromium.launch({args:['--allow-file-access-from-files']});
 const cena=path.join(path.dirname(path.resolve(html)),'.cena-render.html');fs.writeFileSync(cena,fs.readFileSync(html,'utf8').replaceAll('{{SKILL}}','file://'+__dirname));
 const url='file://'+cena,N=4;let total,cues;
 const abre=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error(e);process.exit(1)});
  await p.goto(url);await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));return p};
 const ps=await Promise.all(Array.from({length:N},abre));
 [total,cues]=await ps[0].evaluate(()=>[Math.round(DURACAO*30),cues]);
 await Promise.all(ps.map(async(p,k)=>{for(let i=Math.floor(total*k/N);i<Math.floor(total*(k+1)/N);i++){
  await p.evaluate(t=>{tl.seek(t,false)},i/30);await p.screenshot({path:`${tmp}/${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:93})}}));
 await b.close();fs.writeFileSync(tmp+'/cues.json',JSON.stringify({dur:total/30,cues}));
 x('python3',[path.join(__dirname,'sons.py'),tmp+'/cues.json',tmp+'/fx.wav'],{stdio:'inherit'});
 const ins=['-i',tmp+'/fx.wav'],f=['[1:a]volume=0.5[a0]'];let n=1;
 for(const [k,v] of [['--voz',1],['--musica',.22]])if(opt(k)){ins.push('-i',opt(k));f.push(`[${n+1}:a]volume=${v}[a${n}]`);n++}
 f.push([...Array(n).keys()].map(i=>`[a${i}]`).join('')+`amix=inputs=${n}:normalize=0,alimiter=limit=0.84,apad[a]`);
 x('ffmpeg',['-v','error','-y','-framerate','30','-i',tmp+'/%05d.jpg',...ins,'-filter_complex',f.join(';'),'-map','0:v','-map','[a]','-t',String(total/30),
  '-c:v','libx264','-crf','18','-preset','fast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',out],{stdio:'inherit'});
 fs.rmSync(tmp,{recursive:true});fs.rmSync(cena);console.log('ok',out,total,'quadros')})();

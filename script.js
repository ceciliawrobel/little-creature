// Little Creature — Nox — REVISADO — offline, sem libs, sem bug de save
let s;
try { s = JSON.parse(localStorage.getItem('nox-save')||'null') || null; } catch(e){ s = null; }
s = s || {name:'Nox',hunger:80,energy:80,happy:80,xp:0,lvl:1,souls:0,owned:[],feed:0,play:0,sleep:0,pet:0,caught:0,ach:[]};
let soundOn=true, sleeping=false, gameOn=false, gameTime=0, combo=0, isNight=true;
const $=id=>document.getElementById(id);
const SHOP=[
 {n:'Laço Gótico',p:25,cat:'Visual'},{n:'Capa Vampira',p:40,cat:'Visual'},{n:'Óculos Sombrio',p:50,cat:'Visual'},{n:'Coroa de Rei',p:120,cat:'Visual'},
 {n:'Chapeuzinho',p:30,cat:'Visual'},{n:'Asas Douradas',p:60,cat:'Visual'},{n:'Chifres de Cristal',p:80,cat:'Visual'},
 {n:'Olhos Roxos',p:35,cat:'Olhos'},{n:'Olhos de Fogo',p:70,cat:'Olhos'},{n:'Olhos Dourados',p:45,cat:'Olhos'},
 {n:'Doce Sombrio',p:15,cat:'Comida'},{n:'Poção de Energia',p:20,cat:'Comida'},{n:'Banquete Demoníaco',p:60,cat:'Comida'},
 {n:'Botas Velozes',p:100,cat:'Melhoria'},{n:'Bolsa de Almas',p:90,cat:'Melhoria'},{n:'Cama de Luxo',p:110,cat:'Melhoria'},
 {n:'Fundo Castelo',p:80,cat:'Palco'},{n:'Fundo Floresta',p:80,cat:'Palco'},{n:'Chuva de Estrelas',p:45,cat:'Palco'},
];
function save(){ try{ localStorage.setItem('nox-save',JSON.stringify(s)); }catch(e){} }
function log(t){ let d=$('panel-diary'); if(d) d.innerHTML='<div>• '+t+'</div>'+d.innerHTML; }
function say(t){ let m=$('msg'); if(m) m.textContent=t; }
let audioCtx=null;
function beep(f=440,d=.12){ if(!soundOn) return; try{ audioCtx = audioCtx || new (window.AudioContext||window.webkitAudioContext)(); let o=audioCtx.createOscillator(), g=audioCtx.createGain(); o.frequency.value=f; o.connect(g); g.connect(audioCtx.destination); g.gain.setValueAtTime(.08, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(.001, audioCtx.currentTime+d); o.start(); o.stop(audioCtx.currentTime+d); }catch(e){} }
function upd(){ updateVisual(); $('hungerTxt').textContent=Math.round(s.hunger); $('energyTxt').textContent=Math.round(s.energy); $('happyTxt').textContent=Math.round(s.happy); $('xpTxt').textContent=s.xp; $('lvlTxt').textContent=s.lvl; $('souls').textContent=s.souls; $('hungerBar').style.width=s.hunger+'%'; $('energyBar').style.width=s.energy+'%'; $('happyBar').style.width=s.happy+'%'; renderShop(); renderAch(); renderStats(); save(); }
function gainSouls(n){ s.souls+=n; if(s.owned.includes('Bolsa de Almas')) s.souls+=2; }
function gainXp(n){ s.xp+=n; if(s.xp>=s.lvl*100){ s.xp-=s.lvl*100; s.lvl++; gainSouls(20); say('✨ Evoluiu! Nível '+s.lvl); beep(880,.2); } }
function act(kind){
 if(kind==='feed'){ s.hunger=Math.min(100,s.hunger+30); s.happy=Math.min(100,s.happy+10); s.feed++; say('Nhac nhac... obrigado! 😋'); beep(300,.15); gainSouls(5); gainXp(10); log('Alimentou o Nox'); }
 if(kind==='play'){ s.happy=Math.min(100,s.happy+20); s.energy=Math.max(0,s.energy-10); s.play++; say('Uhuu! Adoro brincar! 🎮'); beep(600,.15); gainSouls(5); gainXp(10); log('Brincou com o Nox'); jump(); }
 if(kind==='sleep'){ sleeping=!sleeping; s.sleep++; say(sleeping?'Boa noite... Zzz 💤':'Acordei! Bora brincar?'); log(sleeping?'Nox dormiu':'Nox acordou'); }
 if(kind==='pet'){ s.happy=Math.min(100,s.happy+5); s.pet++; say('Hehe, cosquinha! ❤️'); beep(800,.1); gainSouls(5); }
 if(kind==='scare'){ say('AHH! 😱'); beep(120,.3); s.happy=Math.max(0,s.happy-5); gainXp(10); setTimeout(()=>say('Oi! Eu sou o '+s.name+' ✨'),3000); }
 if(kind==='sing'){ say('♪ ♫ La la la... 🎵'); beep(520,.2); s.happy=Math.min(100,s.happy+15); }
 if(kind==='bath'){ say('✨ Limpinho e brilhando!'); s.happy=Math.min(100,s.happy+10); }
 checkAch(); upd();
}
function jump(){ let p=$('pet'); if(!p) return; p.style.bottom='90px'; setTimeout(()=>p.style.bottom='18px',450); }
function toggleSound(){ soundOn=!soundOn; say(soundOn?'Som ligado 🔊':'Som desligado 🔇'); }
function renderShop(){ let h=''; SHOP.forEach(it=>{ let has=s.owned.includes(it.n); let can=!has && s.souls>=it.p; h+=`<div class="shop-item"><span>${it.n} — ${it.cat}</span><button onclick="buy('${it.n}',${it.p})" ${!has && !can?'disabled':''}>${has?'Equipar':('💀 '+it.p+' — Comprar')}</button></div>`; }); $('panel-shop').innerHTML=h; }
function updateVisual(){ let h=$('hatEl'), c=$('crownEl'), g=$('glassesEl'); if(h) h.classList.toggle('hidden-item', !s.owned.includes('Chapeuzinho')); if(c) c.classList.toggle('hidden-item', !s.owned.includes('Coroa de Rei')); if(g) g.classList.toggle('hidden-item', !s.owned.includes('Óculos Sombrio')); }
function buy(n,p){ if(s.owned.includes(n)){ say('Equipado: '+n+' ✨'); return; } if(s.souls<p){ say('Faltam Almas! Jogue o minigame 💀'); return; } s.souls-=p; s.owned.push(n); say('Comprou: '+n+' 🎉'); beep(700,.2); checkAch(); upd(); }
function renderAch(){ let list=[['Primeiro Carinho',s.pet>=1],['Comilão',s.feed>=10],['Festinha',s.play>=10],['Soneca',s.sleep>=5],['Caçador de Almas',s.caught>=50],['Rico',s.souls>=1000],['Evoluído',s.lvl>=3],['Fashionista',s.owned.length>=5]]; let h=''; list.forEach(([n,ok])=>{ if(ok && !s.ach.includes(n)){ s.ach.push(n); gainSouls(50); say('🏆 Conquista: '+n+' +50 Almas'); } h+=`<div>${ok?'✅':'🔒'} ${n}</div>`; }); $('panel-ach').innerHTML=h; }
function renderStats(){ $('panel-stats').innerHTML=`<div>Alimentado: ${s.feed} • Brincado: ${s.play} • Dormiu: ${s.sleep} • Carinhos: ${s.pet}</div><div>Almas pegas: ${s.caught}</div><div>Nível: ${s.lvl} • XP: ${s.xp} • Almas: ${s.souls}</div><div>Itens: ${s.owned.join(', ')||'nenhum'}</div>`; }
function checkAch(){ renderAch(); }
function resetAll(){ if(confirm('Resetar tudo?')){ localStorage.removeItem('nox-save'); location.reload(); } }
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{ document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active')); document.querySelectorAll('.panel').forEach(x=>x.classList.add('hidden')); b.classList.add('active'); $('panel-'+b.dataset.tab).classList.remove('hidden'); });
document.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{ document.querySelectorAll('[data-sc]').forEach(x=>x.classList.remove('active')); b.classList.add('active'); $('stage').dataset.sc=b.dataset.sc; say('Cenário: '+b.textContent.trim()); });
document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{ let w=b.dataset.w; $('weatherFx').textContent = w==='chuva'?'🌧️🌧️🌧️':w==='neve'?'❄️❄️❄️':w==='nevoa'?'🌫️🌫️':w==='sol'?'☀️':''; say('Clima: '+b.textContent.trim()); });
$('dayNightBtn').onclick=()=>{ isNight=!isNight; $('period').textContent=isNight?'Noite':'Dia'; say(isNight?'Boa noite... 🌙':'Bom dia! ☀️'); };
$('pet').onclick=()=>act('pet');
$('nameInput').value=s.name; $('nameInput').onchange=e=>{ s.name=e.target.value.trim()||'Nox'; save(); say('Oi! Eu sou o '+s.name+' ✨'); };
function startGame(){ if(gameOn) return; gameOn=true; gameTime=20; combo=0; $('gameInfo').textContent='Minigame ON — 20s! Pegue as 💀'; let iv=setInterval(()=>{ gameTime--; if(gameTime<=0){ clearInterval(iv); gameOn=false; $('gameInfo').textContent='Fim! Você pegou almas 💀'; say('Fim do minigame! 🎉'); upd(); } },1000); spawnSoul(); }
function spawnSoul(){ if(!gameOn) return; let el=document.createElement('div'); el.textContent='💀'; el.style.cssText='position:absolute;top:0;left:'+(Math.random()*80+5)+'%;font-size:22px;z-index:20'; $('stage').appendChild(el); let y=0; let f=setInterval(()=>{ y+=6; el.style.top=y+'px'; let pr=$('pet').getBoundingClientRect(), sr=el.getBoundingClientRect(); if(Math.abs(pr.left-sr.left)<50 && Math.abs(pr.top-sr.top)<60){ s.caught++; gainSouls(8); gainXp(8); combo++; $('combo').textContent=combo>=3?'COMBO x'+combo+' 🔥':''; el.remove(); clearInterval(f); } if(y>200){ el.remove(); clearInterval(f); combo=0; } },30); setTimeout(spawnSoul,500); }
setInterval(()=>{ let h=new Date(); $('clock').textContent=String(h.getHours()).padStart(2,'0')+':'+String(h.getMinutes()).padStart(2,'0'); $('period').textContent=h.getHours()>=18||h.getHours()<6?'Noite':h.getHours()<12?'Manhã':'Tarde'; if(!sleeping){ s.hunger=Math.max(0,s.hunger-1); s.energy=Math.max(0,s.energy-1); s.happy=Math.max(0,s.happy-1); if(s.hunger<30) say('Ronc... tô com fome! 🍖'); } else { s.energy=Math.min(100,s.energy+4); } upd(); },5000);
$('stage').addEventListener('mousemove',e=>{ if(!gameOn) return; let r=e.currentTarget.getBoundingClientRect(); $('pet').style.left=(e.clientX-r.left-60)+'px'; $('pet').style.transition='none'; });
document.addEventListener('keydown',e=>{ if(!gameOn) return; let p=$('pet'); let l=parseInt(p.style.left||'200'); if(e.key==='ArrowLeft') p.style.left=(l-30)+'px'; if(e.key==='ArrowRight') p.style.left=(l+30)+'px'; });
upd(); say('Oi! Eu sou o '+s.name+' ✨');

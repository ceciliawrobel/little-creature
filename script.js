const $=s=>document.querySelector(s);
const KEY='little-creature-nox-v2';
const SHOP=[
 {id:'hat',name:'Chapéu fofo',price:30,icon:'🎩',desc:'Chapéu da loja. Não é parte do Nox.'},
 {id:'crown',name:'Coroa',price:60,icon:'👑',desc:'Coroa dourada equipável.'},
 {id:'glasses',name:'Óculos',price:40,icon:'👓',desc:'Óculos escuros equipáveis.'},
 {id:'bow',name:'Laço',price:25,icon:'🎀',desc:'Laço vermelho equipável.'}];
let state={name:'Nox',hunger:80,energy:80,happy:80,xp:0,coins:50,day:1,scene:'night',weather:'clear',owned:[],equipped:[],diary:[],achievements:[],personality:'Curioso',sound:true};
try{const s=JSON.parse(localStorage.getItem(KEY)); if(s) state={...state,...s};}catch(e){}
function save(){localStorage.setItem(KEY,JSON.stringify(state));}
function level(){return 1+Math.floor(state.xp/100)}
function xpInLevel(){return state.xp%100}
// NOX SVG — corpo felpudo irregular, NUNCA bola lisa. Grupos separados: cauda, corpo, rosto, acessórios.
function noxSVG(){
 const acc=state.equipped;
 const hat=acc.includes('hat')?'<path d="M82 38 Q105 2 132 34 Q158 6 176 38 L178 52 L80 52 Z" fill="#3c2450"/><rect x="76" y="48" width="108" height="12" rx="6" fill="#ff4d6d"/>':'';
 const crown=acc.includes('crown')?'<path d="M94 38 L102 10 L118 28 L130 6 L143 28 L158 10 L166 40 L94 40 Z" fill="#ffd166" stroke="#b7791f" stroke-width="2"/>':'';
 const glasses=acc.includes('glasses')?'<g><circle cx="90" cy="128" r="22" fill="#111" opacity=".92"/><circle cx="170" cy="128" r="22" fill="#111" opacity=".92"/><rect x="108" y="122" width="44" height="6" rx="3" fill="#111"/></g>':'';
 const bow=acc.includes('bow')?'<g transform="translate(204 150)"><path d="M0 0 L24 -16 L24 16 Z M0 0 L-24 -16 L-24 16 Z" fill="#ff2e63"/><circle r="7" fill="#c9184a"/></g>':'';
 return `<svg viewBox="0 0 260 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nox">
  <defs><radialGradient id="eyeG" cx="38%" cy="32%" r="75%"><stop offset="0%" stop-color="#ff8fa3"/><stop offset="35%" stop-color="#ff2e4d"/><stop offset="100%" stop-color="#7a0018"/></radialGradient></defs>
  <!-- CAUDA: grupo próprio -->
  <g id="nox-tail"><path d="M42 218 Q4 214 12 176 Q18 150 42 162 Q20 176 34 192 Q58 208 66 214 Z" fill="#171018"/><path d="M18 180 Q10 168 20 158 Q28 172 38 166 Q24 180 20 188 Q14 194 18 180Z" fill="#ff2e4d"/></g>
  <!-- ASAS -->
  <g id="nox-wings"><path d="M18 150 Q2 118 24 108 Q28 130 40 138 Q18 138 22 150Z" fill="#27182f"/><path d="M242 150 Q258 118 236 108 Q232 130 220 138 Q242 138 238 150Z" fill="#27182f"/></g>
  <!-- CORPO FELPUdo: silhueta irregular com tufos, não elipse -->
  <g id="nox-body"><path d="M130 28 L146 12 L150 30 L172 16 L172 38 L196 28 L190 52 L214 48 L198 70 L226 78 L198 92 L224 112 L196 116 L210 140 L182 138 L192 162 L164 154 L168 178 L142 166 L138 190 L126 168 L104 182 L104 156 L78 164 L84 140 L56 142 L70 118 L42 112 L68 96 L48 78 L76 74 L64 52 L90 56 L84 34 L108 42 L112 18 L130 36Z" fill="#171018"/>
  <path d="M130 42 Q188 42 196 118 Q202 178 172 224 Q148 252 130 252 Q112 252 88 224 Q58 178 64 118 Q72 42 130 42Z" fill="#1e1428"/>
  <path d="M78 96 Q70 132 84 180 M182 96 Q190 132 176 180 M102 62 Q96 92 100 118 M158 62 Q164 92 160 118" stroke="#332043" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M84 240 L96 220 L104 242 M152 242 L164 220 L176 240 M112 250 L122 232 L132 250" fill="#171018"/></g>
  <!-- CHIFRES pequenos -->
  <g id="nox-horns"><path d="M82 48 Q68 16 92 8 Q84 28 96 44Z" fill="#2a1428"/><path d="M178 48 Q192 16 168 8 Q176 28 164 44Z" fill="#2a1428"/></g>
  <!-- ROSTO -->
  <g id="nox-face">
   <path d="M130 58 L137 74 L155 75 L141 86 L146 103 L130 93 L114 103 L119 86 L105 75 L123 74Z" fill="#ff2e4d"/>
   <g class="eye eye-l"><ellipse cx="90" cy="128" rx="25" ry="29" fill="url(#eyeG)"/><ellipse cx="90" cy="128" rx="9" ry="15" fill="#12020a"/><circle cx="82" cy="116" r="6" fill="#fff"/><circle cx="97" cy="139" r="2.5" fill="#fff" opacity=".8"/></g>
   <g class="eye eye-r"><ellipse cx="170" cy="128" rx="25" ry="29" fill="url(#eyeG)"/><ellipse cx="170" cy="128" rx="9" ry="15" fill="#12020a"/><circle cx="162" cy="116" r="6" fill="#fff"/><circle cx="177" cy="139" r="2.5" fill="#fff" opacity=".8"/></g>
   <path d="M112 176 Q130 188 148 176" stroke="#ff8fa3" stroke-width="3" fill="none" stroke-linecap="round"/>
   <path d="M72 150 Q80 158 88 152 M172 150 Q180 158 188 152" stroke="#ff8fa3" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  </g>
  <!-- PATINHAS -->
  <g id="nox-feet"><ellipse cx="96" cy="258" rx="20" ry="10" fill="#0f0a16"/><ellipse cx="164" cy="258" rx="20" ry="10" fill="#0f0a16"/></g>
  <!-- ACESSÓRIOS: só se comprados + equipados -->
  <g id="nox-accessories">${hat}${crown}${glasses}${bow}</g>
  <g id="nox-sleep" style="display:none"><path d="M68 128 Q90 142 112 128 M148 128 Q170 142 192 128" stroke="#12020a" stroke-width="5" fill="none" stroke-linecap="round"/><text x="205" y="48" font-size="28">Z z z</text></g>
 </svg>`;}
function renderNox(){$('#nox').innerHTML=noxSVG(); const sleeping=state.energy<18; $('#nox').className='nox '+(sleeping?'sleeping':'idle'); $('#nox-sleep').style.display=sleeping?'':'none'; if(sleeping) $('#moodLabel').textContent='Dormindo';}
function render(){
 $('#hungerVal').textContent=Math.round(state.hunger);$('#energyVal').textContent=Math.round(state.energy);$('#happyVal').textContent=Math.round(state.happy);
 $('#hungerBar').style.width=state.hunger+'%';$('#energyBar').style.width=state.energy+'%';$('#happyBar').style.width=state.happy+'%';
 $('#xpVal').textContent='Nv '+level()+' • '+xpInLevel()+'/100 XP';$('#xpBar').style.width=xpInLevel()+'%';$('#coinsVal').textContent=state.coins;
 $('#dayLabel').textContent='Dia '+state.day;$('#personalityLabel').textContent=state.personality;
 $('#stage').className='stage '+state.scene+(state.weather==='rain'?' rain':state.weather==='snow'?' snow':'');
 $('#sceneSel').value=state.scene;$('#weatherSel').value=state.weather;
 $('#weatherLabel').textContent=state.weather==='rain'?'🌧️ Chuva':state.weather==='snow'?'❄️ Neve':'🌙 Noite estrelada';
 renderShop();renderInv();renderAch();renderDiary();renderNox();save();}
function fx(t){const d=document.createElement('div');d.className='fx';d.textContent=t;d.style.left=(30+Math.random()*50)+'%';d.style.top='38%';$('#fx').appendChild(d);setTimeout(()=>d.remove(),1400);}
function msg(t){$('#message').textContent=t;}
function gain(xp=5,coins=0){state.xp+=xp;state.coins+=coins;if(state.coins<0)state.coins=0;checkAch();}
function checkAch(){const all=[['first-pet','Primeiro carinho',state.happy>85],['rich','100 moedas',state.coins>=100],['level3','Nível 3',level()>=3],['shopper','Primeira compra',state.owned.length>0]];all.forEach(([id,name,ok])=>{if(ok&&!state.achievements.includes(id)){state.achievements.push(id);msg('🏆 Conquista: '+name+'!');fx('🏆');}});}
function renderShop(){$('#shopList').innerHTML=SHOP.map(i=>`<div class="card"><div class="icon">${i.icon}</div><h4>${i.name}</h4><p>${i.desc}</p><b>🪙 ${i.price}</b><br><button onclick="buyItem('${i.id}')" ${state.owned.includes(i.id)?'disabled':''}>${state.owned.includes(i.id)?'✅ Comprado':'Comprar'}</button></div>`).join('')||'<p>Loja vazia.</p>';}
function renderInv(){if(!state.owned.length){$('#invList').innerHTML='<p>Nenhum item ainda. Compre na loja.</p>';return;}
 $('#invList').innerHTML=SHOP.filter(i=>state.owned.includes(i.id)).map(i=>`<div class="card"><div class="icon">${i.icon}</div><h4>${i.name}</h4><button onclick="toggleEquip('${i.id}')">${state.equipped.includes(i.id)?'❌ Tirar':'✅ Equipar'}</button></div>`).join('');}
function renderAch(){const all=[['first-pet','Primeiro carinho'],['rich','100 moedas'],['level3','Nível 3'],['shopper','Primeira compra']];$('#achList').innerHTML=all.map(([id,n])=>`<li>${state.achievements.includes(id)?'🏆':'🔒'} ${n}</li>`).join('');}
function renderDiary(){$('#diaryList').innerHTML=state.diary.map(d=>`<li><b>${d.date}:</b> ${d.text}</li>`).join('')||'<li>Diário vazio.</li>';}
window.buyItem=id=>{const it=SHOP.find(x=>x.id===id);if(state.coins<it.price){msg('Moedas insuficientes para '+it.name+'. Jogue o minigame!');return;}state.coins-=it.price;state.owned.push(id);msg('Você comprou '+it.name+'! Equipe no Inventário.');gain(5);render();};
window.toggleEquip=id=>{state.equipped=state.equipped.includes(id)?state.equipped.filter(x=>x!==id):[...state.equipped,id];msg(state.equipped.includes(id)?'Equipado!':'Acessório retirado. Nox voltou ao visual padrão.');render();};
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));document.querySelectorAll('.tabpane').forEach(x=>x.classList.remove('active'));b.classList.add('active');$('#tab-'+b.dataset.tab).classList.add('active');}));
function act(a){const n=$('#nox');if(a==='feed'){state.hunger=Math.min(100,state.hunger+22);state.happy=Math.min(100,state.happy+5);gain(8,2);fx('🍎');msg('Nox comeu e ficou feliz!');}
 if(a==='play'){n.className='nox jump';state.happy=Math.min(100,state.happy+14);state.energy=Math.max(0,state.energy-8);gain(10,3);fx('🎈');msg('Nox pulou de alegria!');setTimeout(renderNox,750);}
 if(a==='pet'){n.className='nox happy';state.happy=Math.min(100,state.happy+12);gain(6);fx('💖');msg('Nox amou o carinho!');setTimeout(renderNox,850);}
 if(a==='sleep'){state.energy=Math.min(100,state.energy+35);state.day++;msg('Nox dormiu bem. Novo dia!');}
 if(a==='walk'){const w=$('#noxWrap');w.style.left=(Math.random()*60+20)+'%';state.happy=Math.min(100,state.happy+6);gain(7,2);fx('🚶');msg('Nox passeou um pouquinho.');}
 if(a==='clean'){state.happy=Math.min(100,state.happy+8);gain(4);fx('🫧');msg('Nox ficou limpinho!');}
 render();}
document.querySelectorAll('[data-act]').forEach(b=>b.addEventListener('click',()=>act(b.dataset.act)));
$('#nox').addEventListener('click',()=>act('play'));
$('#noxWrap').addEventListener('mouseenter',()=>{if(state.happy<95)act('pet')});
document.addEventListener('mousemove',e=>{const r=$('#nox').getBoundingClientRect();if(!r.width)return;const dx=(e.clientX-(r.left+r.width/2))/80,dy=(e.clientY-(r.top+r.height/2))/80;document.querySelectorAll('.eye').forEach(el=>el.style.transform=`translate(${Math.max(-4,Math.min(4,dx))}px,${Math.max(-3,Math.min(3,dy))}px)`);});
$('#earnBtn').addEventListener('click',()=>{state.coins+=5;gain(2);msg('+5 moedas!');render();});
$('#unequipAll').addEventListener('click',()=>{state.equipped=[];msg('Todos os acessórios retirados.');render();});
$('#renameBtn').addEventListener('click',()=>{const n=prompt('Novo nome do Nox:',state.name);if(n)state.name=n.trim()||'Nox';render();});
$('#sceneSel').addEventListener('change',e=>{state.scene=e.target.value;render();});
$('#weatherSel').addEventListener('change',e=>{state.weather=e.target.value;render();});
$('#weatherBtn').addEventListener('click',()=>{state.weather=state.weather==='clear'?'rain':state.weather==='rain'?'snow':'clear';render();});
$('#soundBtn').addEventListener('click',()=>{state.sound=!state.sound;$('#soundBtn').textContent='🔊 Som: '+(state.sound?'on':'off');save();});
$('#saveDiary').addEventListener('click',()=>{const t=$('#diaryText').value.trim();if(!t)return;state.diary.unshift({date:new Date().toLocaleDateString('pt-BR'),text:t});$('#diaryText').value='';msg('Diário salvo!');render();});
$('#resetBtn').addEventListener('click',()=>{if(confirm('Apagar todo o progresso?')){localStorage.removeItem(KEY);location.reload();}});
// Minigame
let timer=null,score=0,time=15;
$('#startGame').addEventListener('click',()=>{score=0;time=15;$('#gameScore').textContent=0;$('#gameTime').textContent=15;$('#gameArea').innerHTML='';clearInterval(timer);timer=setInterval(()=>{time--;$('#gameTime').textContent=time;if(Math.random()<.8){const s=document.createElement('div');s.className='game-star';s.textContent='⭐';s.style.left=Math.random()*85+'%';s.style.top=Math.random()*75+'%';s.onclick=()=>{score++;$('#gameScore').textContent=score;gain(5,5);s.remove();};$('#gameArea').appendChild(s);setTimeout(()=>s.remove(),2200);}if(time<=0){clearInterval(timer);msg('Fim do minigame! Você fez '+score+' pontos.');}},1000);});

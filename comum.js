export const firebaseConfig={apiKey:"AIzaSyBesYBQKE_snuxPhG6HA6LkJFzLBKcojkQ",authDomain:"ipanema-pedidos.firebaseapp.com",projectId:"ipanema-pedidos",storageBucket:"ipanema-pedidos.firebasestorage.app",messagingSenderId:"240447527001",appId:"1:240447527001:web:9ce4694eb62ec68051f948"};
export const LOJA="sinchon";
export const $=id=>document.getElementById(id);
export const el=(t,txt,c)=>{const e=document.createElement(t);if(txt!=null)e.textContent=txt;if(c)e.className=c;return e};
export const btn=(t,fn,c)=>{const b=el("button",t,c);b.onclick=fn;return b};
export const NOMES={};window.CATALOGO.forEach(g=>g.i.forEach(([id,ko,en])=>NOMES[id]={ko,en}));
export const won=n=>"₩"+Math.round(n).toLocaleString("en-US");
export const preco=id=>Number(String((window.PRECOS||{})[id]||0).replace(/\D/g,""));
export const qtd=q=>{const n=Math.floor(Number(q));return n>0&&n<=20?n:0};
export const hora=t=>t?t.toDate().toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:"Asia/Seoul"}):"";
export function inicioDoDia(){const d=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Seoul"}).format(new Date());return new Date(d+"T00:00:00+09:00")}
// minutos que faltam (negativo = passou do tempo)
export const restam=inicio=>inicio?Math.ceil(window.MINUTOS-(Date.now()-inicio.toMillis())/60000):window.MINUTOS;
export function relogio(inicio){const m=restam(inicio),e=el("span",m>=0?m+"분 min":"+"+(-m)+"분 초과 over","tempo"+(m<=0?" fim":m<=15?" perto":""));return e}
let ac=null;
export function bip(){if(!ac)return;ac.resume();[0,.25,.5].forEach(t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=988;g.gain.value=.4;o.connect(g);g.connect(ac.destination);o.start(ac.currentTime+t);o.stop(ac.currentTime+t+.16)});navigator.vibrate&&navigator.vibrate([200,100,200])}
export function ligarSom(botao){const acordado=()=>navigator.wakeLock&&navigator.wakeLock.request("screen").catch(()=>{});
 botao.onclick=()=>{ac=ac||new AudioContext();bip();acordado();botao.textContent="🔔 ON"};
 document.addEventListener("visibilitychange",()=>{if(!document.hidden&&ac){ac.resume();acordado()}})}

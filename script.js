const total=30;
const today=new Date().toISOString().slice(0,10);
const saved=JSON.parse(localStorage.getItem('oraculo')||'{}');
const img=document.getElementById('img');
const info=document.getElementById('info');
const btn=document.getElementById('btn');
function show(n){
 img.src='cartas/carta'+n+'.png';
 img.style.display='block';
 info.textContent='Esta es tu carta de hoy. Vuelve mañana para recibir una nueva.';
 btn.style.display='none';
}
if(saved.date===today){show(saved.card);}
btn.onclick=()=>{
 const n=Math.floor(Math.random()*total)+1;
 localStorage.setItem('oraculo',JSON.stringify({date:today,card:n}));
 show(n);
};
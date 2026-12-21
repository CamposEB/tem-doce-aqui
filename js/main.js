const WA='5521993544426';
const ITENS=[
['Doces personalizados','Decorados no tema da sua festa, do clássico ao personagem favorito.'],
['Bolo personalizado','Bolos sob encomenda para casamentos, 15 anos e aniversários.'],
['Carrinhos Gourmet','Estações exclusivas que viram a atração da festa.'],
['Pães de mel','Clássicos recheados, perfeitos para lembrancinhas e mesas de doces.'],
['Bombons','Bombons finos para compor a mesa e presentear convidados.'],
['Paletas e picolés','Refrescantes e fotogênicos, sucesso em festas ao ar livre.'],
['Cupcakes','Decorados no tema, ideais para mesas temáticas.'],
['Algodão doce e pirulitos','O toque nostálgico que crianças e adultos adoram.']];
const grade=document.getElementById('itens'),checks=document.getElementById('checks');
ITENS.forEach(([n,d])=>{
 const c=document.createElement('article');c.className='card';
 c.innerHTML='<h3></h3><p></p><a target="_blank" rel="noopener">Pedir orçamento</a>';
 c.querySelector('h3').textContent=n;c.querySelector('p').textContent=d;
 c.querySelector('a').href='https://wa.me/'+WA+'?text='+encodeURIComponent('Olá! Quero orçamento de: '+n);
 grade.appendChild(c);
 const l=document.createElement('label');const i=document.createElement('input');i.type='checkbox';i.value=n;l.append(i,document.createTextNode(n));checks.appendChild(l);
});
document.getElementById('form').addEventListener('submit',e=>{
 e.preventDefault();
 const v=id=>document.getElementById(id).value.trim();
 const sel=[...checks.querySelectorAll('input:checked')].map(i=>i.value);
 let msg='Olá! Sou '+v('nome')+'. Quero orçamento para '+v('tipo').toLowerCase()+'.';
 if(v('data'))msg+=' Data: '+v('data').split('-').reverse().join('/')+'.';
 if(v('convidados'))msg+=' Convidados: ~'+v('convidados')+'.';
 if(sel.length)msg+=' Tenho interesse em: '+sel.join(', ')+'.';
 window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank');
});
let ult=0;const topo=document.getElementById('topo');
addEventListener('scroll',()=>{const y=scrollY;topo.classList.toggle('rolou',y>40);topo.classList.toggle('esconde',y>ult&&y>300);ult=y},{passive:true});

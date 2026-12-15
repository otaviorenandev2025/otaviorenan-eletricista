const servicos=[
{n:"Instalações Elétricas",d:"Instalações novas e completas com segurança e acabamento limpo.",p:"a partir de R$ 180",base:700},
{n:"Manutenção",d:"Diagnóstico e correção de falhas, disjuntores desarmando, tomadas e iluminação.",p:"a partir de R$ 120",base:300},
{n:"Reformas",d:"Modernização da rede elétrica, troca de fiação e adequação do imóvel.",p:"a partir de R$ 350",base:680},
{n:"Quadros de Distribuição",d:"Montagem, organização, identificação e troca de quadros e disjuntores.",p:"a partir de R$ 280",base:350},
{n:"Cabeamento",d:"Passagem de cabos, eletrodutos e organização da rede.",p:"a partir de R$ 150",base:300},
{n:"Padrão de Entrada",d:"Instalação e adequação do padrão de entrada conforme a concessionária.",p:"a partir de R$ 400",base:1200},
];
const grid=document.getElementById('servicosGrid');
grid.innerHTML=servicos.map(s=>`<article><div style="font-size:28px">⚡</div><h3>${s.n}</h3><p>${s.d}</p><div class="price">${s.p}</div><button class="btn-gold" onclick="selecionarServico('${s.n}')">Orçar este serviço</button></article>`).join('');
function selecionarServico(nome){document.getElementById('fServico').value=nome;document.getElementById('orcamento').scrollIntoView({behavior:'smooth'});atualizarEstimativa();}
function calc(base,qtd,urg){let mult=urg==='Emergência'?1.6:urg==='Urgente'?1.3:1;let min=Math.round(base*mult*Math.max(1,qtd/5));let max=Math.round(min*1.8);return `R$ ${min} — R$ ${max}`;}
function atualizarEstimativa(){
 const mapa={instalacao:700,manutencao:300,reforma:680,quadro:350,cabeamento:300,padrao:1.200,iluminacao:100,outro:200};
 const s=document.getElementById('quickServico').value, q=parseInt(document.getElementById('quickQtd').value||5), u=document.getElementById('quickUrgencia').value;
 const urg=u==='emergencia'?'Emergência':u==='urgente'?'Urgente':'Normal';
 document.getElementById('quickEstimate').textContent='Estimativa: '+calc(mapa[s]||200,q,urg);
 const serv=document.getElementById('fServico').value; const baseMap={'Instalação elétrica':700,'Manutenção':300,'Reforma elétrica':680,'Quadro de distribuição':350,'Cabeamento':300,'Padrão de entrada':1200,'Iluminação / Tomadas':100,'Outro':200};
 const q2=parseInt(document.getElementById('fQtd').value||5); const urg2=document.getElementById('fUrgencia').value;
 document.getElementById('estimateFull').textContent=calc(baseMap[serv]||700,q2,urg2);
}
['quickServico','quickQtd','quickUrgencia','fServico','fQtd','fUrgencia'].forEach(id=>document.getElementById(id).addEventListener('input',atualizarEstimativa));
atualizarEstimativa();
let ultimoResumo='';
document.getElementById('formOrcamento').addEventListener('submit',e=>{e.preventDefault();
 const d={nome:document.getElementById('fNome').value, whats:document.getElementById('fWhats').value, imovel:document.getElementById('fImovel').value, urg:document.getElementById('fUrgencia').value, serv:document.getElementById('fServico').value, qtd:document.getElementById('fQtd').value, desc:document.getElementById('fDesc').value, contato:document.getElementById('fContato').value, est:document.getElementById('estimateFull').textContent};
 ultimoResumo=`ORÇAMENTO - OTÁVIO RENAN ELETRICISTA\nNome: ${d.nome}\nWhatsApp: ${d.whats}\nImóvel: ${d.imovel}\nServiço: ${d.serv}\nQuantidade: ${d.qtd}\nUrgência: ${d.urg}\nContato: ${d.contato}\nEstimativa: ${d.est}\nDescrição: ${d.desc}`;
 document.getElementById('summaryBox').innerHTML=`<h3>Resumo do seu orçamento</h3><p>${ultimoResumo.replace(/\n/g,'<br>')}</p><p><small>Estimativa inicial. Valor final após visita/análise.</small></p>`;
 document.getElementById('btnSendWhats').href='https://wa.me/5535997073648?text='+encodeURIComponent('Olá Otávio! Quero um orçamento.\n\n'+ultimoResumo);
 document.getElementById('summaryBox').scrollIntoView({behavior:'smooth'});
});
document.getElementById('btnCopy').addEventListener('click',()=>{if(!ultimoResumo){alert('Gere o resumo primeiro.');return;}navigator.clipboard.writeText(ultimoResumo).then(()=>alert('Resumo copiado!'));});

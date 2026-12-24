// Gera as páginas de busca da V5 a partir do próprio v5/index.html (visual, logo, rodapé, calendário).
// Depois de mudar a V5 (calendário, telefone, estilo): node ferramentas/gerar-paginas.cjs
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..') + '/', V = R + 'v5/', OFICIAL = 'https://ardefa.com.br/', PREVIA = 'https://douglassistemas2010.github.io/projeto_ardefa_novo/';
const t = fs.readFileSync(V + 'index.html', 'utf8').replaceAll('\r\n', '\n');
const entre = (a, b) => { const i = t.indexOf(a), j = t.indexOf(b, i + a.length); if (i < 0 || j < 0) throw Error('não achei: ' + a.slice(0, 50)); return t.slice(i, j + b.length); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// uma pasta abaixo: imagens sobem um nível e âncoras do menu voltam para a página principal
const sobe = h => h.replaceAll('="../', '="../../').replace(/(<a\b[^>]*?href=")#/g, '$1../#').replaceAll('href="calendario-itinerante/"', 'href="../calendario-itinerante/"').replaceAll('href="triplice-lavagem/"', 'href="../triplice-lavagem/"').replaceAll('href="onde-devolver/"', 'href="../onde-devolver/"');

/* ---------- peças tiradas da V5 ---------- */
const estilo = entre('<style>\n/* =====', '</style>').slice(8, -8).replaceAll('url(../v3/', 'url(../../v3/');
const icones = entre('<svg width="0" height="0"', '</svg>\n'), barra = sobe(entre('<header class="barra', '</header>')).replace('barra alto', 'barra'), gaveta = sobe(entre('<div class="gaveta"', '</nav>\n</div>'));
const rodape = sobe(entre('<footer class="rodape">', '</footer>'));
const flutua = sobe(entre('<div class="flutua"', '</div>')), doca = sobe(entre('<nav class="doca"', '</nav>')).replace('href="../#calendario"', 'href="../calendario-itinerante/"');
const lavaH = sobe(entre('<ol class="passos r"', '</ol>') + '\n' + entre('<div class="tanque r"', '<div class="vidro nota')).replace(/\s*<\/div>\s*<div class="vidro nota$/, '');
const js = (a, b) => entre(a, b).slice(0, -b.length);
const blocoLava = js('  /* ---------- tríplice lavagem', '  /* ---------- assinatura'), blocoMarca = js('  /* ---------- assinatura', '  /* ---------- associados');
const ico = i => `<svg class="ico"><use href="#${i}"/></svg>`;
const AGENDA = 'https://agendamento.inpev.org.br/Page/Home.aspx', ZAP = m => 'https://api.whatsapp.com/send?phone=554436491417&amp;text=' + encodeURIComponent(m), GUIA = 'https://www.sistemacampolimpo.org.br/logistica-reversa/passo-a-passo-da-destinacao/', ROTA = 'https://www.google.com/maps/dir/?api=1&amp;destination=-24.2507266,-53.8703575';

fs.mkdirSync(V + 'comum', {recursive: true});
fs.writeFileSync(V + 'comum/estilo.css', '/* Gerado por ferramentas/gerar-paginas.cjs a partir da V5: não editar aqui. */\n' + estilo + `
/* ---------- páginas de busca ---------- */
.topo-p{position:relative;isolation:isolate;overflow:hidden;color:#fff;background:#0B3B34;padding:clamp(108px,12vw,164px) 0 clamp(56px,6vw,84px)}
.topo-p > img{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;object-position:60% 50%}
.topo-p::after{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(70vw 50vw at 0 30%,rgba(0,169,157,.34),transparent 70%),linear-gradient(90deg,rgba(6,28,24,.92),rgba(6,28,24,.5))}
.topo-p h1{font-size:clamp(2.2rem,5vw,4.2rem);font-weight:600;max-width:19ch;margin:18px 0 20px;line-height:1.08}
.topo-p .lead{max-width:58ch;font-size:clamp(1.0625rem,1.4vw,1.25rem);color:#E2F1EE}
.trilha-p{display:flex;flex-wrap:wrap;gap:4px 10px;font-weight:600;color:#A9EDE5}.trilha-p a{display:inline-flex;align-items:center;min-height:44px;text-underline-offset:5px}.trilha-p span{display:inline-flex;align-items:center}.trilha-p span::before{content:"";width:7px;height:7px;margin-right:12px;border:solid;border-width:2px 2px 0 0;rotate:45deg}
.topo-p .abre-bts{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.pag :is(.cab,.chama) h2{font-size:clamp(1.75rem,3.4vw,2.9rem)}
.tres{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.dois{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.ct{padding:clamp(22px,2.4vw,34px);display:grid;gap:12px;align-content:start}.ct h3{font-size:1.375rem}.ct p,.ct li{color:var(--tinta-2)}.ct .bt{justify-self:start;margin-top:8px}
.bola-c{width:52px;height:52px;display:grid;place-items:center;border-radius:50%;background:var(--agua-f);color:#fff}.bola-c .ico{width:25px;height:25px}
.ct dl{display:grid;gap:10px}.ct dt{font-size:.9375rem;color:var(--tinta-2)}.ct dd{font-weight:600}.ct dd a{display:inline-block;padding-block:10px;margin-block:-10px}
.lst{display:grid;gap:10px}.lst li{position:relative;padding-left:30px}.lst li::before{content:"";position:absolute;left:4px;top:.42em;width:14px;height:7px;border:solid var(--agua-f);border-width:0 0 2.5px 2.5px;rotate:-45deg}
.nume{counter-reset:n;display:grid;gap:12px}.nume li{counter-increment:n;position:relative;min-height:38px;padding:6px 0 0 54px}.nume li::before{content:counter(n);position:absolute;left:0;top:0;width:38px;height:38px;display:grid;place-items:center;border-radius:50%;background:var(--ceu);color:#fff;font:500 1rem var(--tit)}
.busca-l{display:flex;align-items:center;gap:12px;max-width:620px;margin-bottom:22px;padding:4px 20px;background:#fff;border:2px solid rgba(6,38,43,.2);border-radius:99px}.busca-l:focus-within{border-color:var(--agua-f)}.busca-l input{flex:1;min-width:0;height:56px;border:0;outline:0;background:none;font-size:1.125rem}
.locais{columns:3 300px;column-gap:12px}
.local{break-inside:avoid;margin-bottom:12px;padding:20px 22px;border-radius:24px;background:#fff;box-shadow:0 22px 44px -36px rgba(6,58,64,.8)}.local h3{font-size:1.1875rem;margin-bottom:8px}.local li{padding-block:9px;border-top:1px solid var(--linha);line-height:1.45;color:var(--tinta-2)}.local li b{display:block;color:var(--tinta);font-weight:600}.local li.foi b::after{content:"realizado";margin-left:8px;padding:2px 9px;border-radius:99px;background:#E4EEEC;color:#41595C;font-size:.8125rem;font-weight:600}
.vazio{padding:22px;border-radius:24px;background:#fff}
.munis{display:flex;flex-wrap:wrap;gap:9px}.munis li{padding:9px 16px;border-radius:99px;background:#fff;border:1px solid var(--linha);font-weight:600}
.veja{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:12px}.veja a{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:76px;padding:16px 24px;font:500 1.125rem/1.3 var(--tit);letter-spacing:-.025em;text-decoration:none;transition:transform .4s var(--sai)}.veja a:hover{transform:translateY(-3px)}
.fonte{margin-top:22px;color:var(--tinta-2);font-size:.9688rem}.fonte a{text-underline-offset:4px}
.pag .duv{grid-template-columns:1fr;gap:26px}.pag .duv .cab{position:static}
.pag .anoitecer .rodape{margin-top:clamp(44px,5vw,70px)}.chama{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:22px 40px}.chama h2{max-width:18ch}.chama div{display:flex;flex-wrap:wrap;gap:12px}
.lava-so{display:grid;grid-template-columns:1fr 1.08fr;gap:clamp(24px,4vw,60px);align-items:center}
@media (max-width:1060px){.tres{grid-template-columns:1fr}.lava-so{grid-template-columns:minmax(0,1fr)}.lava-so .tanque{order:-1}}
@media (max-width:720px){.dois{grid-template-columns:minmax(0,1fr)}.topo-p .abre-bts .bt{flex:1 1 150px;padding-inline:14px}.chama div,.chama .bt{width:100%}}
`);

fs.writeFileSync(V + 'comum/paginas.js', `/* Gerado por ferramentas/gerar-paginas.cjs a partir da V5: não editar aqui. */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const entra = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('v'); entra.unobserve(e.target); } }), {rootMargin: '0px 0px -6% 0px'});
  $$('.r').forEach(e => entra.observe(e));

  const tz = 'America/Sao_Paulo', agora = new Date(), hoje = new Intl.DateTimeFormat('en-CA', {timeZone: tz}).format(agora);
  $('#ano').textContent = Math.max(2027, +hoje.slice(0, 4));
  if ($('#sit')) {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone: tz, weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false}).formatToParts(agora).map(p => [p.type, p.value]));
    const min = (+p.hour % 24) * 60 + +p.minute, aberta = !['Sat', 'Sun'].includes(p.weekday) && min >= 480 && min < 1020;
    $('#sit').textContent = aberta ? 'Aberta agora.' : 'Fechada agora.';
  }
  if (/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) $$('[data-rota]').forEach(a => a.href = 'https://maps.apple.com/?daddr=-24.2507266,-53.8703575&q=ARDEFA&dirflg=d');
  $('#gaveta').addEventListener('click', e => { if (e.target.closest('a')) $('#gaveta').hidePopover(); });
  let yAnt = 0; const rola = () => { const y = scrollY, fim = y + innerHeight > document.documentElement.scrollHeight - 420; $('#doca').classList.toggle('mostra', y > 420 && !fim); if (Math.abs(y - yAnt) < 8) return; $('#doca').classList.toggle('foge', y > yAnt && y > 160); yAnt = y; };
  addEventListener('scroll', rola, {passive: true}); rola();

  /* calendário por localidade: marca o que já passou, mostra a próxima data e filtra */
  if ($('#locais')) {
    $$('[data-dia]').forEach(li => { if (li.dataset.dia < hoje) li.classList.add('foi'); });
    const prox = $$('[data-dia]').filter(li => li.dataset.dia >= hoje).sort((a, b) => a.dataset.dia < b.dataset.dia ? -1 : 1)[0];
    if (prox) { $('#av-t').textContent = 'Próximo recebimento: ' + $('h3', prox.closest('.local')).textContent; $('#av-p').textContent = $('b', prox).textContent + '. ' + $('span', prox).textContent; }
    const limpa = s => s.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase().trim(), cs = $$('.local').map(e => [e, limpa(e.textContent)]);
    $('#q').addEventListener('input', e => { const q = limpa(e.target.value); let n = 0; cs.forEach(([el, tx]) => { const ok = tx.includes(q); el.hidden = !ok; n += ok; }); $('#q-n').textContent = q ? n + (n === 1 ? ' localidade encontrada' : ' localidades encontradas') : ''; $('#vazio').hidden = n > 0; });
  }

  if ($('#tanque')) {
${blocoLava}  }

${blocoMarca}})();
`);

/* ---------- calendário: abreviações da planilha por extenso ---------- */
const CAL = JSON.parse(entre('id="calData">', '</script>').slice(13, -9));
const LOC = {'ALTO PIQUIRI': 'Alto Piquiri', 'ASSIS CHATEUBRIAND': 'Assis Chateaubriand', 'M.C.RONDON': 'Marechal Cândido Rondon', 'S J DAS PALMEIRAS': 'São José das Palmeiras', BRASILANDIA: 'Brasilândia do Sul', GUAIRA: 'Guaíra', MARIPA: 'Maripá', 'NOVA STA ROSA': 'Nova Santa Rosa', 'COMUM. STO ANT.': 'Comunidade Santo Antônio (pavilhão)', 'COMUNID. STO ANTONIO': 'Comunidade Santo Antônio (salão da igreja)', 'COM.S.JOSE/CAFELANDIA': 'Comunidade São José, Cafelândia', 'CENTRAL STA CRUZ': 'Central Santa Cruz', 'SANTA RITA/T. ROXA': 'Santa Rita, Terra Roxa', 'SEDE-ALVORADA CVEL': 'Sede Alvorada, Cascavel', 'SUB-SEDE STA HEL': 'Sub-Sede, Santa Helena', 'EXT. EXPER. COPAGRIL': 'Estação Experimental Copagril', ITAIPULANDIA: 'Itaipulândia', JESUITAS: 'Jesuítas', TUPASSI: 'Tupãssi', 'CONCORDIA OESTE': 'Concórdia do Oeste', 'ENTRE RIOS': 'Entre Rios do Oeste', CARAJAS: 'Carajás', PEROLA: 'Pérola', PALMITOLANDIA: 'Palmitolândia', PALMITOPOLIS: 'Palmitópolis', PAULISTANEA: 'Paulistânia', FORMOSA: 'Formosa do Oeste'};
const peq = new Set(['do', 'da', 'das', 'de', 'dos', 'e']), titulo = s => s.toLowerCase().replace(/(^|[\s\-/.])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()).split(' ').map((w, i) => i && peq.has(w.toLowerCase()) ? w.toLowerCase() : w).join(' ');
const lugar = s => LOC[s.toUpperCase()] || titulo(s);
const UN = {CVALE: 'C.Vale', IRIEDI: 'I.Riedi', COPACOL: 'Copacol', COPAGRIL: 'Copagril', COOATOL: 'Cooatol', INTEGRADA: 'Integrada', AGROPAR: 'Agropar', AGROBICKELLTDA: 'Agro Bickel', AHORIZONTE: 'Agrícola Horizonte', AGRICHORIZONTE: 'Agrícola Horizonte', AGRICOLAHORIZONTE: 'Agrícola Horizonte', AGRICOLAANDREIS: 'Agrícola Andreis', SOUZACRUZ: 'Souza Cruz', PAVCOMUNITARIO: 'Pavilhão comunitário', PAVILHCOMUNITARIO: 'Pavilhão comunitário', SALÃODAIGREJA: 'Salão da igreja', 'CAFELAND-SALÃODAIGREJA': 'Cafelândia, salão da igreja', UNIDLSJOÃO: 'Unidade L. S. João', GOIERÊ: 'Goioerê'};
const unid = s => s.split('/').map(u => UN[u.toUpperCase().replace(/[.\s]/g, '')] || titulo(u.trim())).join(' e ');
const dt = d => { const [a, m, x] = d.split('-').map(Number); return new Date(a, m - 1, x); }, h = x => x.replace(/^0/, '').replace(':00', 'h').replace(':', 'h');
const locais = {}; for (const i of CAL.itens) { const l = locais[lugar(i.local)] ??= new Map(), k = i.data + unid(i.unidade) + i.inicio + i.fim; if (l.has(k)) l.get(k).n++; else l.set(k, {...i, n: 1}); }
const nomes = Object.keys(locais).sort((a, b) => a.localeCompare(b, 'pt-BR'));
const ancora = n => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const listaLocais = nomes.map(n => `<article class="local" id="${ancora(n)}"><h3>${esc(n)}</h3><ul>${[...locais[n].values()].sort((a, b) => a.data < b.data ? -1 : 1).map(i => `<li data-dia="${i.data}"><b><time datetime="${i.data}">${dt(i.data).toLocaleDateString('pt-BR', {day: 'numeric', month: 'long', year: 'numeric'})}</time></b><span>${esc(unid(i.unidade))}, das ${h(i.inicio)} às ${h(i.fim)}${i.n > 1 ? ` (${i.n} equipes)` : ''}</span></li>`).join('')}</ul></article>`).join('\n');
const NLOC = new Set(CAL.itens.map(i => i.local)).size, NAT = CAL.itens.length;

/* ---------- páginas ---------- */
const cartao = (i, tit, corpo, d = 0) => `<div class="vidro ct r" style="--d:${d}"><span class="bola-c">${ico(i)}</span><h3>${tit}</h3>${corpo}</div>`;
const duvidas = (tit, l) => `<section class="secao claro"><div class="miolo duv"><div class="cab"><h2>${tit}</h2></div><div class="lista">${l.map(([q, a]) => `<details class="vidro r" name="faq"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
const munis = ['Alto Piquiri', 'Assis Chateaubriand', 'Brasilândia do Sul', 'Entre Rios do Oeste', 'Guaíra', 'Itaipulândia', 'Jesuítas', 'Marechal Cândido Rondon', 'Maripá', 'Mercedes', 'Nova Aurora', 'Nova Santa Rosa', 'Pato Bragado', 'Quatro Pontes', 'São José das Palmeiras', 'São Pedro do Iguaçu', 'Terra Roxa', 'Toledo', 'Tupãssi'].filter(c => locais[c]);

const PAG = {
  'onde-devolver': {curto: 'Onde devolver', tit: 'Onde devolver embalagens de agrotóxicos em Palotina | ARDEFA', desc: 'Central em Palotina, de segunda a sexta, das 8h às 17h, e postos itinerantes no Oeste do Paraná. Veja prazo, o que levar e como agendar a devolução.', img: 'foto-barracao.webp', alt: 'Barracão da central de recebimento da ARDEFA, em Palotina',
    h1: 'Onde devolver embalagens vazias de agrotóxicos', lead: 'No Oeste do Paraná, a ARDEFA recebe as embalagens vazias de defensivos agrícolas na central de Palotina e em postos itinerantes. O local certo é o indicado na nota fiscal de compra.',
    bts: `<a class="bt bt-agua" href="${AGENDA}" target="_blank" rel="noopener">${ico('i-cal')}Agendar entrega</a><a class="bt bt-claro" data-rota href="${ROTA}" target="_blank" rel="noopener">Traçar rota</a>`,
    faq: [['Posso devolver em qualquer lugar?', 'A devolução deve ser feita no local indicado na nota fiscal de compra. Na região, você pode entregar na central da ARDEFA em Palotina ou nos postos itinerantes. Na dúvida, fale com a revenda ou com a central: (44) 3649-1417.'], ['Preciso agendar?', 'Recomendamos agendar pelo sistema online do inpEV, o que agiliza o atendimento. Nos postos itinerantes, basta comparecer no dia e horário indicados no calendário.'], ['E se sobrou produto na embalagem?', 'Nesse caso, o prazo é de até seis meses após o vencimento do produto. Fale com a revenda ou com a central antes de levar.']],
    corpo: `<section class="secao manha"><div class="miolo"><div class="cab r"><h2>Dois jeitos de entregar</h2></div><div class="dois">
${cartao('i-pin', 'Central de recebimento em Palotina', `<dl><div><dt>Endereço</dt><dd><a data-rota href="${ROTA}" target="_blank" rel="noopener">Rodovia PR 364, Km 07, Linha Alvorada<br>Palotina-PR, CEP 85950-000</a></dd></div><div><dt>Horário</dt><dd>Segunda a sexta, das 8h às 17h. <span id="sit"></span></dd></div><div><dt>Telefone e WhatsApp</dt><dd><a href="tel:+554436491417">(44) 3649-1417</a></dd></div></dl><a class="bt bt-tinta" href="${AGENDA}" target="_blank" rel="noopener">Agendar entrega</a>`)}
${cartao('i-truck', 'Postos itinerantes', `<p>Dois caminhões da ARDEFA vão até as localidades da região. O calendário do ${CAL.semestre} teve ${NAT} atendimentos em ${NLOC} localidades, em unidades das empresas associadas e espaços das comunidades.</p><p>No dia marcado, basta comparecer no horário indicado.</p><a class="bt bt-tinta" href="../calendario-itinerante/">Ver o calendário</a>`, 1)}
</div></div></section>
<section class="secao agua"><div class="miolo"><div class="cab r"><h2>Prazo e o que levar</h2></div><div class="tres">
${cartao('i-cal', 'Até um ano após a compra', '<p>O prazo conta da data da compra. Se sobrar produto na embalagem, vai até seis meses depois do vencimento.</p>')}
${cartao('i-check', 'Como levar', '<ul class="lst"><li>Embalagens rígidas lavadas, com o fundo perfurado e tampadas</li><li>Embalagens flexíveis intactas, dentro do saco de recolhimento</li><li>Separadas por tipo, com rótulos e caixas</li></ul><a class="bt bt-linha" href="../triplice-lavagem/">Como lavar</a>', 1)}
${cartao('i-doc', 'Guarde o comprovante', '<p>Na entrega é emitido o comprovante de devolução. Guarde: a fiscalização pode pedir.</p>', 2)}
</div></div></section>
<section class="secao verde"><div class="miolo"><div class="cab r"><h2>Municípios no calendário itinerante</h2><p>Além da central em Palotina, a equipe atendeu estas cidades e comunidades próximas no ${CAL.semestre}.</p></div><ul class="munis r">${munis.map(c => `<li>${c}</li>`).join('')}</ul></div></section>`},

  'calendario-itinerante': {curto: 'Calendário itinerante', tit: 'Calendário itinerante de embalagens de agrotóxicos | ARDEFA', desc: 'Datas, horários e locais do recebimento itinerante de embalagens vazias de defensivos agrícolas em Toledo, Guaíra, Terra Roxa e região.', img: 'frota-grande.webp', alt: 'Caminhões da ARDEFA que fazem o recebimento itinerante',
    h1: 'Calendário de recebimento itinerante', lead: `A equipe da ARDEFA vai até você para receber as embalagens vazias de defensivos agrícolas. ${CAL.semestre}: ${NAT} atendimentos em ${NLOC} localidades do Oeste do Paraná.`,
    bts: `<a class="bt bt-agua" href="#datas">${ico('i-search')}Achar minha localidade</a><a class="bt bt-claro" href="${ZAP('Olá! Gostaria de saber as próximas datas de recolhimento itinerante da ARDEFA.')}" target="_blank" rel="noopener">Perguntar no WhatsApp</a>`,
    corpo: `<section class="secao claro" id="datas"><div class="miolo"><div class="aviso r">${ico('i-cal')}<div><b id="av-t">As datas do ${CAL.semestre} já foram concluídas.</b><p id="av-p">O próximo calendário será publicado aqui. Enquanto isso, a central em Palotina recebe de segunda a sexta.</p></div><a class="bt bt-tinta bt-p" href="../onde-devolver/">Entregar na central</a></div>
<div class="cab r" style="margin-top:44px"><h2>Datas por localidade</h2><p>Horários e locais do ${CAL.semestre}. Os já realizados servem de referência de onde a equipe atende.</p></div>
<label class="busca-l">${ico('i-search')}<span class="so-leitor">Buscar localidade ou empresa</span><input id="q" type="search" autocomplete="off" placeholder="Exemplo: Guaíra"></label><p id="q-n" aria-live="polite" class="fonte" style="margin:0 0 14px"></p>
<div class="locais" id="locais">
${listaLocais}
</div><p class="vazio" id="vazio" hidden>Nenhuma localidade com esse nome. Fale com a central: (44) 3649-1417.</p></div></section>
<section class="secao agua"><div class="miolo"><div class="cab r"><h2>Antes de sair de casa</h2></div><div class="tres">
${cartao('i-check', 'Lave e perfure', '<p>Embalagens rígidas passam pela tríplice lavagem ou pela lavagem sob pressão e têm o fundo perfurado. As tampas vão junto.</p><a class="bt bt-linha" href="../triplice-lavagem/">Como lavar</a>')}
${cartao('i-doc', 'Separe por tipo', '<p>Flexíveis e não laváveis vão intactas, dentro do saco de recolhimento. Leve também os rótulos e as caixas.</p>', 1)}
${cartao('i-truck', 'Chegue no horário', '<p>No posto itinerante basta comparecer no dia e horário marcados. Você recebe o comprovante de devolução.</p>', 2)}
</div></div></section>`},

  'triplice-lavagem': {curto: 'Tríplice lavagem', tit: 'Tríplice lavagem de embalagens de agrotóxicos: como fazer', desc: 'Passo a passo da tríplice lavagem e da lavagem sob pressão das embalagens de defensivos agrícolas, quais não lavar e como guardar até a devolução.', img: 'hero-1920.webp', alt: '',
    h1: 'Tríplice lavagem: como fazer do jeito certo', lead: 'São três enxágues com água limpa, na hora de preparar a calda. Evita desperdício do produto, protege o meio ambiente e é indispensável para reciclar a embalagem.',
    bts: `<a class="bt bt-agua" href="#passo-a-passo">Ver o passo a passo</a><a class="bt bt-claro" href="../onde-devolver/">Onde devolver</a>`,
    faq: [['Toda embalagem precisa ser lavada?', 'As embalagens rígidas com produto que se mistura em água, sim. As flexíveis e as não laváveis devem ser entregues intactas, dentro do saco de recolhimento.'], ['O que fazer com a água da lavagem?', 'Ela vai para dentro do tanque do pulverizador. Por isso a lavagem é feita durante o preparo da calda.'], ['A tampa vai junto?', 'Sim. Depois de lavada e perfurada no fundo, a embalagem é guardada e devolvida com a tampa.']],
    corpo: `<section class="secao agua" id="passo-a-passo"><div class="miolo"><div class="cab r"><h2>Passo a passo em quatro etapas</h2><p>Toque em uma etapa para ver a demonstração.</p></div><div class="lava-so">
${lavaH}
</div></div></section>
<section class="secao manha"><div class="miolo"><div class="dois">
${cartao('i-check', 'Tríplice lavagem em detalhe', '<ol class="nume"><li>Esvazie totalmente a embalagem no tanque.</li><li>Coloque água limpa até ¼ do volume.</li><li>Feche bem a tampa e agite em todos os sentidos por cerca de 30 segundos.</li><li>Despeje a água no tanque, sem respingar, e deixe escorrer por mais 30 segundos.</li><li>Repita mais duas vezes.</li><li>Perfure o fundo para inutilizar.</li></ol>')}
${cartao('i-truck', 'Lavagem sob pressão', '<p>Para pulverizador com funil e bico de lavagem.</p><ol class="nume"><li>Esvazie totalmente a embalagem no tanque.</li><li>Encaixe a embalagem no funil do pulverizador.</li><li>Acione o jato de água limpa.</li><li>Direcione o jato para todas as paredes internas por 30 segundos.</li><li>Passe a água da lavagem para o tanque.</li><li>Perfure o fundo para inutilizar.</li></ol>', 1)}
</div><p class="fonte r">Fonte: <a href="${GUIA}" target="_blank" rel="noopener">Sistema Campo Limpo, inpEV</a>, que segue a norma ABNT NBR 13.968. Siga também o rótulo e a bula do produto.</p></div></section>
<section class="secao verde"><div class="miolo"><div class="cab r"><h2>Como guardar até a devolução</h2></div><div class="tres">
${cartao('i-check', 'Rígidas', '<p>Lavadas, perfuradas e tampadas, de preferência na própria caixa de embarque. A caixa não é perfurada.</p>')}
${cartao('i-doc', 'Flexíveis', '<p>Esvaziadas por completo no uso e guardadas no saco de resgate, fechado e identificado.</p>', 1)}
${cartao('i-cal', 'Prazo', '<p>Guarde em lugar adequado, com tampas, rótulos e caixas, separadas por tipo. Devolva em até um ano após a compra.</p>', 2)}
</div></div></section>`}
};

const extra = {'i-check': '<path d="M20 6 9 17l-5-5"/>', 'i-doc': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5"/>', 'i-search': '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'};
const usados = new Set(['i-arrow', 'i-chat', 'i-phone', ...[...Object.values(PAG).map(p => p.corpo + p.bts).join('').matchAll(/href="#(i-[\w-]+)"/g)].map(m => m[1])]);
const sims = [...usados].filter(i => !icones.includes(`id="${i}"`)).map(i => { if (!extra[i]) throw Error('ícone ' + i); return `<symbol id="${i}" viewBox="0 0 24 24">${extra[i]}</symbol>`; }).join('');

for (const [slug, p] of Object.entries(PAG)) {
  const url = OFICIAL + slug + '/';
  const ld = {'@context': 'https://schema.org', '@graph': [
    {'@type': 'WebPage', '@id': url + '#pagina', url, name: p.tit, description: p.desc, inLanguage: 'pt-BR', isPartOf: {'@id': OFICIAL + '#site'}, about: {'@id': OFICIAL + '#ardefa'}, publisher: {'@id': OFICIAL + '#ardefa'}},
    {'@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'ARDEFA', item: OFICIAL}, {'@type': 'ListItem', position: 2, name: p.curto, item: url}]},
    {'@type': ['NGO', 'RecyclingCenter'], '@id': OFICIAL + '#ardefa', name: 'ARDEFA', url: OFICIAL, telephone: '+55-44-3649-1417', address: {'@type': 'PostalAddress', streetAddress: 'Rodovia PR 364, Km 07, Linha Alvorada', addressLocality: 'Palotina', addressRegion: 'PR', postalCode: '85950-000', addressCountry: 'BR'}, openingHoursSpecification: {'@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00'}},
    ...(p.faq ? [{'@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}}))}] : [])]};
  const outras = Object.entries(PAG).filter(([s]) => s !== slug).map(([s, o]) => `<a class="vidro" href="../${s}/">${o.curto}${ico('i-arrow')}</a>`).join('') + `<a class="vidro" href="../">Conheça a ARDEFA${ico('i-arrow')}</a>`;
  fs.mkdirSync(V + slug, {recursive: true});
  fs.writeFileSync(V + slug + '/index.html', `<!doctype html>
<!-- Gerado por ferramentas/gerar-paginas.cjs: não editar aqui. -->
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.tit)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="theme-color" content="#07363C">
<!-- PRÉVIA: tirar ao publicar no ardefa.com.br -->
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${url}">
<link rel="icon" href="../../assets/marca/favicon.ico" sizes="32x32">
<link rel="icon" href="../../assets/marca/favicon.svg" type="image/svg+xml">
<link rel="icon" href="../../assets/marca/icone-96.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="../../assets/marca/icone-apple.png">
<link rel="manifest" href="../../assets/marca/site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="ARDEFA">
<meta property="og:title" content="${esc(p.h1)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${PREVIA}v5/${slug}/">
<meta property="og:image" content="${PREVIA}assets/marca/compartilhar.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="../../v3/fontes/sora.woff2" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<script>document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="../comum/estilo.css">
</head>
<body class="pag">
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
${icones}${sims ? `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${sims}</svg>\n` : ''}${barra}
${gaveta}

<main id="conteudo">
<section class="topo-p"><img src="../../assets/site/${p.img}" alt="${esc(p.alt)}" fetchpriority="high">
  <div class="miolo"><nav class="trilha-p" aria-label="Você está em"><a href="../">ARDEFA</a><span aria-current="page">${p.curto}</span></nav>
  <h1>${p.h1}</h1><p class="lead">${p.lead}</p><div class="abre-bts">${p.bts}</div></div></section>
${p.corpo}
${p.faq ? duvidas('Dúvidas comuns', p.faq) : ''}
<section class="secao"><div class="miolo"><h2 class="so-leitor">Veja também</h2><div class="veja r">${outras}</div></div></section>
<section class="secao anoitecer" id="contato"><div class="miolo"><div class="chama r"><h2>Ficou com dúvida? Fale com a central.</h2><div><a class="bt bt-sol" href="${ZAP('Olá, venho em contato através do site da ARDEFA.')}" target="_blank" rel="noopener">${ico('i-chat')}WhatsApp</a><a class="bt bt-claro" href="tel:+554436491417">${ico('i-phone')}(44) 3649-1417</a></div></div>
${rodape}
</div></section>
</main>
${flutua}
${doca}
<script src="../comum/paginas.js" defer></script>
</body>
</html>
`);
  console.log(slug, p.tit.length, p.desc.length);
}
console.log(nomes.length + ' localidades');

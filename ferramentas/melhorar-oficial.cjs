// Monta a versão melhorada do site que está hoje em ardefa.com.br: mesmo visual, mais leve e mais fácil de achar no Google.
// Origem: _site_antigo/ (igual ao que está no ar). Não altera a origem nem o repositório oficial.
//   node ferramentas/melhorar-oficial.cjs                 -> prévia em oficial/ (com noindex)
//   node ferramentas/melhorar-oficial.cjs --final <pasta>  -> arquivos para o endereço oficial (sem noindex)
const fs = require('fs'), path = require('path');
const { chromium } = require('C:/Douglas_Desenv/ferramentas/navegador/node_modules/playwright-core');
const RAIZ = path.join(__dirname, '..'), ORIGEM = path.join(RAIZ, '_site_antigo'), KIT = 'C:/Douglas_Desenv/douglas.dev/kit';
const iFinal = process.argv.indexOf('--final'), FINAL = iFinal > 0;
if (FINAL && !process.argv[iFinal + 1]) throw new Error('Diga a pasta: --final <pasta>');
const SAIDA = FINAL ? path.resolve(process.argv[iFinal + 1]) : path.join(RAIZ, 'oficial');
const OFICIAL = 'https://ardefa.com.br/', BASE = FINAL ? OFICIAL : 'https://douglassistemas2010.github.io/projeto_ardefa_novo/oficial/';
const HOJE = new Date().toLocaleDateString('sv-SE');
const ler = p => fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
const gravar = (n, t) => { const p = path.join(SAIDA, n); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); };
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Troca que falha alto se o trecho não existir (ou existir em quantidade inesperada).
const troca = (t, de, para, vezes = 1) => {
  const n = typeof de === 'string' ? t.split(de).length - 1 : (t.match(new RegExp(de.source, de.flags.includes('g') ? de.flags : de.flags + 'g')) || []).length;
  if (n !== vezes) throw new Error(`Esperava ${vezes}, achei ${n}: ${String(de).slice(0, 90)}`);
  return typeof de === 'string' ? t.split(de).join(para) : t.replace(new RegExp(de.source, de.flags.includes('g') ? de.flags : de.flags + 'g'), () => para);
};

const PAGINAS = {
  'index.html': { url: '', titulo: 'ARDEFA Palotina | Embalagens vazias de defensivos agrícolas', desc: 'Devolva embalagens vazias de defensivos agrícolas (agrotóxicos) na ARDEFA, em Palotina-PR. Agende a entrega e veja os postos itinerantes no Oeste do Paraná.' },
  'historia.html': { url: 'historia.html', nome: 'Nossa História', titulo: 'História da ARDEFA | Embalagens vazias no Oeste do Paraná', desc: 'Desde 2001 a ARDEFA, de Palotina-PR, destina embalagens vazias de defensivos agrícolas: 27 municípios, 16 empresas associadas e mais de 75 milhões de embalagens.' },
  'calendario_ardefa.html': { url: 'calendario_ardefa.html', nome: 'Calendário de Recebimento', titulo: 'Calendário ARDEFA 2026: recebimento de embalagens vazias', desc: 'Datas, horários e locais do recebimento itinerante de embalagens vazias de defensivos agrícolas da ARDEFA no Oeste do Paraná. Calendário do 1º semestre de 2026.' },
};

const v5 = ler(path.join(RAIZ, 'v5/index.html'));
const grafo = JSON.parse(v5.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
const tipo = x => grafo.find(n => [].concat(n['@type']).includes(x));
const org = tipo('NGO'), site = tipo('WebSite'), faq = tipo('FAQPage');
org.logo = BASE + 'icone-512.png';
org.image = ['compartilhar.jpg', 'imagens/leve/ardefa1.webp', 'imagens/leve/equipe.webp', 'imagens/leve/ardefa0.webp'].map(x => BASE + x);

const dados = arq => {
  const p = PAGINAS[arq], id = OFICIAL + p.url;
  const pagina = { '@type': 'WebPage', '@id': id + '#pagina', url: id, name: p.titulo, description: p.desc, inLanguage: 'pt-BR', isPartOf: { '@id': site['@id'] }, about: { '@id': org['@id'] }, primaryImageOfPage: BASE + 'compartilhar.jpg' };
  if (!p.url) return [org, site, pagina, faq];
  return [org, site, pagina, { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: OFICIAL }, { '@type': 'ListItem', position: 2, name: p.nome, item: id }] }];
};

const cabeca = arq => {
  const p = PAGINAS[arq], url = OFICIAL + p.url;
  return `<title>${esc(p.titulo)}</title>
<meta name="description" content="${esc(p.desc)}">
${FINAL ? '<meta name="robots" content="index, follow, max-image-preview:large">' : '<meta name="robots" content="noindex">'}
<link rel="canonical" href="${url}">
<link rel="icon" href="favicon.ico" sizes="48x48">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="theme-color" content="#2E7D32">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ARDEFA">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(p.titulo)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${FINAL ? url : BASE + p.url}">
<meta property="og:image" content="${BASE}compartilhar.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="ARDEFA: devolução de embalagens vazias de defensivos agrícolas em Palotina, Paraná">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': dados(arq) }).replace(/</g, '\\u003c')}</script>`;
};

const assinatura = `<div class="footer-developer" style="margin-top:1rem;padding-top:1rem;border-top:1px solid rgba(255,255,255,0.1);text-align:center;">
${ler(KIT + '/assinatura.html').replace(/<!--[\s\S]*?-->\s*/, '').replace('class="dd-assinatura"', 'class="dd-assinatura dd-escuro"').replace('o%20NOME%20DO%20APP', 'o%20site%20da%20ARDEFA').trim()}
</div>`;

// Perguntas: o texto é o mesmo dos dados estruturados, como o Google exige.
const LINKS = [
  ['calendario_ardefa.html', 'Ver o calendário itinerante'], null,
  ['https://www.sistemacampolimpo.org.br/logistica-reversa/passo-a-passo-da-destinacao/#lavagem', 'Ver o passo a passo da lavagem'],
  ['https://agendamento.inpev.org.br/Page/Home.aspx', 'Agendar a entrega'], null];
const duvidas = `<section class="duvidas reveal" id="duvidas">
<div class="section-header">
<h2 class="section-heading">Dúvidas sobre a devolução</h2>
</div>
<div class="duvidas-lista">
${faq.mainEntity.map((q, i) => { const l = LINKS[i], fora = l && /^http/.test(l[0]); return `<details${i ? '' : ' open'}>
<summary><h3>${esc(q.name)}</h3><i class="fas fa-chevron-down" aria-hidden="true"></i></summary>
<p>${esc(q.acceptedAnswer.text)}</p>${l ? `\n<p><a href="${l[0]}"${fora ? ' target="_blank" rel="noopener noreferrer"' : ''}>${l[1]}</a></p>` : ''}
</details>`; }).join('\n')}
</div>
</section>

`;
const estiloDuvidas = `
/* DÚVIDAS */
.duvidas { background: var(--white); padding: 5rem 10%; }
.duvidas-lista { max-width: 900px; margin: 2.5rem auto 0; display: grid; gap: 1rem; }
.duvidas details { background: #f4f7f6; border-radius: 14px; border-left: 4px solid var(--primary); }
.duvidas summary { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 44px; padding: 1.1rem 1.4rem; cursor: pointer; list-style: none; border-radius: 14px; }
.duvidas summary::-webkit-details-marker { display: none; }
.duvidas summary:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.duvidas summary h3 { font-size: 1.1rem; font-weight: 700; color: #1B5E20; line-height: 1.4; }
.duvidas summary i { color: var(--secondary); transition: transform .3s ease; }
.duvidas details[open] summary i { transform: rotate(180deg); }
.duvidas details p { padding: 0 1.4rem 1.1rem; color: #444; line-height: 1.7; }
.duvidas details a { display: inline-block; padding: .6rem 0; color: #01679f; font-weight: 600; }
@media (max-width: 768px) { .duvidas { padding: 3.5rem 5%; } }
`;

// O arquivo no ar termina cortado no meio do código do menu: no celular o botão nunca aparecia.
const fimDoMenu = `
        } else {
            icon.className = 'fas fa-bars';
            this.setAttribute('aria-label', 'Abrir menu');
        }
        this.setAttribute('aria-expanded', nav.classList.contains('active'));
    });
    menuToggle.setAttribute('aria-expanded', 'false');

    // Escolheu uma opção: fecha o menu
    nav.addEventListener('click', function(e) {
        if (e.target.closest('a') && nav.classList.contains('active')) menuToggle.click();
    });
})();
</script>
</body>
</html>
`;
const estiloMenu = `
/* MENU NO CELULAR E NO TABLET: logos e botão na mesma linha */
@media (max-width: 1200px) {
    header, header.scrolled { padding: .7rem 4%; flex-wrap: wrap; }
    .logo { width: auto; flex: 1; min-width: 0; margin: 0; justify-content: flex-start; gap: 8px; }
    .logo img, header.scrolled .logo img { height: auto; min-width: 0; flex: 0 1 auto; }
    .logo .logo-img { max-width: min(34%, 150px); }
    .logo .inpev-logo { max-width: min(31%, 112px); }
    .logo .camposlimpo-header-logo { max-width: min(27%, 92px); }
    .menu-toggle { display: block; order: 2; width: 46px; height: 46px; margin-left: 8px; flex: none; }
    nav { display: none; order: 3; width: 100%; margin-top: 10px; max-height: calc(100vh - 90px); overflow-y: auto; }
    nav.active { display: flex; justify-content: center; }
    nav ul { flex-direction: column; align-items: center; gap: .8rem; width: 100%; padding: 0; }
    nav a { display: block; padding: .6rem 1rem; font-size: 1.1rem; }
}
`;

const usadas = new Set();
const LARGURA = { 'imagens/campolimpo.png': 560, 'imagens/logo-ardefa.png': 560, 'imagens/inpev-logo.png': 560, 'imagens/ardefabrasao.png': 720, 'imagens/localizacao.jpg': 960 };
const larguraDe = n => LARGURA[n] || (/fundo|agricultor/.test(n) ? 1920 : /campolimpo\d/.test(n) ? 1100 : 1280);
const leves = t => t.replace(/imagens\/([\w/-]+)\.(png|jpe?g)/g, (m, nome) => { usadas.add(m); return `imagens/leve/${nome}.webp`; });

const EMAIL = 'palotina@embalagensvazias.org.br';
const comum = (t, arq) => {
  t = troca(t, /<title>[^<]*<\/title>/, cabeca(arq));
  t = t.replace(/<!-- Favicon ARDEFA -->\n(<link rel="(icon|apple-touch-icon)"[^>]*>\n)+/, '');
  // Script do Cloudflare que não existe mais no servidor (erro 404) e e-mail que ficou embaralhado por causa dele.
  t = t.replace(/<script data-cfasync="false" src="\/cdn-cgi[^>]*><\/script>/g, '');
  t = t.replace(/<a href="\/cdn-cgi\/l\/email-protection[^"]*"([^>]*)><span class="__cf_email__"[\s\S]*?<\/span><\/a>/g, `<a href="mailto:${EMAIL}"$1>${EMAIL}</a>`);
  t = t.replace(/(<li><i class="fas fa-phone"><\/i> )\(44\) 3649-1417/, '$1<a href="tel:+554436491417" style="color:inherit;text-decoration:none;">(44) 3649-1417</a>');
  t = troca(t, /<div class="footer-developer"[\s\S]*?<\/a>\n<\/div>/, assinatura);
  t = troca(t, '</head>', '<link rel="stylesheet" href="marca/assinatura.css">\n<script src="marca/assinatura.js" defer></script>\n</head>');
  t = t.replace(/alt="Tertulia"/g, 'alt="Tertúlia"').replace(/alt="(Integrada D&3|D&3)"/g, 'alt="D&amp;3 Insumos Agrícolas"');
  return t;
};

const MUDAR = {
  'index.html': t => {
    t = troca(t, `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('imagens/agendamento.jpg')`, 'linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45))'); // foto que nunca existiu no servidor
    if (!/'Fechar menu'\);\s*$/.test(t)) throw new Error('O fim do index.html mudou: rever o conserto do menu');
    t = troca(t.trimEnd() + fimDoMenu, /\n<\/style>(?=[\s\S]*<section class="hero")/, '\n' + estiloMenu + '</style>');
    t = troca(t, '/* CALENDAR */', estiloDuvidas.trim() + '\n\n/* CALENDAR */');
    t = troca(t, '<section class="map-section reveal" id="mapa">', duvidas + '<section class="map-section reveal" id="mapa">');
    t = troca(t, '<li><a href="#associados" style="color:#aaa; text-decoration:none;">Associados</a></li>', `<li><a href="#associados" style="color:#aaa; text-decoration:none;">Associados</a></li>
<li><a href="historia.html" style="color:#aaa; text-decoration:none;">História da ARDEFA</a></li>
<li><a href="calendario_ardefa.html" style="color:#aaa; text-decoration:none;">Calendário de recebimento</a></li>
<li><a href="#duvidas" style="color:#aaa; text-decoration:none;">Dúvidas sobre a devolução</a></li>`);
    t = troca(t, '<img alt="Brasão ARDEFA"', '<img loading="lazy" alt="Brasão da ARDEFA, Palotina, fundada em 10/10/2001"');
    t = troca(t, 'alt="Fachada Central ARDEFA"', 'alt="Ilustração da rede de recebimento da ARDEFA no Oeste do Paraná"');
    t = troca(t, 'Acesso o sistema', 'Acesse o sistema');
    return troca(t, '<link href="https://cdnjs.', `<link rel="preload" as="image" href="imagens/leve/fundosite.webp" fetchpriority="high">\n<link href="https://cdnjs.`);
  },
  'historia.html': t => {
    t = troca(t, /<!-- OPERAÇÃO ARDEFA -->\n<div class="operacao-img">[\s\S]*?<\/div>\n/, ''); // foto que não existe no servidor
    t = t.replace(/(<img alt=")ARDEFA \d+("[^>]*>\s*<figcaption>)([^<]+)/g, (m, a, b, leg) => a + leg + ' da ARDEFA' + b + leg);
    t = t.replace(/(<li>)<img (src="imagens\/associados)/g, '$1<img loading="lazy" $2');
    t = t.replace(/(<li><\/li>\n)+/g, '');
    return troca(t, 'alt="Equipe ARDEFA"', 'loading="lazy" alt="Equipe da ARDEFA em frente à central de recebimento, em Palotina"');
  },
  'calendario_ardefa.html': t => {
    // O arquivo no ar termina cortado, dentro de um script que por isso nunca roda: sai o pedaço e a página é fechada.
    const corte = t.lastIndexOf('<script>');
    if (t.indexOf('</script>', corte) > 0) throw new Error('O fim do calendário mudou: rever');
    t = t.slice(0, corte).trimEnd() + '\n</body>\n</html>\n';
    t = troca(t, /<script>\n\);\n    \} else \{[\s\S]*?<\/script>\n/, ''); // sobra de código que dava erro
    return troca(t, '<a href="#" style="color:#aaa; text-decoration:none;">Calendário</a>', '<a href="index.html#duvidas" style="color:#aaa; text-decoration:none;">Dúvidas sobre a devolução</a>');
  },
};

(async () => {
  if (SAIDA === ORIGEM || SAIDA === RAIZ) throw new Error('Pasta de saída não permitida');
  for (const arq of Object.keys(PAGINAS)) {
    const t = leves(MUDAR[arq](comum(ler(path.join(ORIGEM, arq)), arq)));
    if (/cdn-cgi|__cf_email__/.test(t)) throw new Error('Sobrou resto do Cloudflare em ' + arq);
    gravar(arq, t);
  }
  for (const f of ['assinatura.css', 'assinatura.js']) gravar('marca/' + f, ler(KIT + '/' + f));
  const M = path.join(RAIZ, 'assets/marca');
  for (const [de, para] of [['favicon.ico', 'favicon.ico'], ['favicon.svg', 'favicon.svg'], ['icone-apple.png', 'apple-touch-icon.png'], ['icone-512.png', 'icone-512.png'], ['compartilhar.jpg', 'compartilhar.jpg']]) gravar(para, fs.readFileSync(path.join(M, de)));

  const nav = await chromium.launch({ channel: 'msedge' }), aba = await nav.newPage();
  let antes = 0, depois = 0;
  for (const n of [...usadas].sort()) {
    const b = fs.readFileSync(path.join(ORIGEM, n));
    const r = await aba.evaluate(async ([u, max]) => {
      const i = new Image; i.src = u; await i.decode();
      const w = Math.min(max, i.naturalWidth), h = Math.round(i.naturalHeight * w / i.naturalWidth), c = document.createElement('canvas');
      c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, w, h);
      return c.toDataURL('image/webp', .82).split(',')[1];
    }, [`data:image/${n.endsWith('png') ? 'png' : 'jpeg'};base64,` + b.toString('base64'), larguraDe(n)]);
    const s = Buffer.from(r, 'base64'); antes += b.length; depois += s.length;
    gravar(n.replace('imagens/', 'imagens/leve/').replace(/\.\w+$/, '.webp'), s);
  }
  // Os endereços antigos de ícone continuam existindo, só que leves (eram 1,4 MB cada).
  const svg = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(M, 'favicon.svg')).toString('base64');
  for (const l of [16, 32]) gravar(`favicon-${l}x${l}.png`, Buffer.from(await aba.evaluate(async ([u, l]) => {
    const i = new Image; i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = c.height = l; c.getContext('2d').drawImage(i, 0, 0, l, l); return c.toDataURL().split(',')[1];
  }, [svg, l]), 'base64'));
  await nav.close();

  if (FINAL) {
    gravar('robots.txt', ler(path.join(RAIZ, 'robots.txt')).replace('Disallow: /_site_antigo/\n', ''));
    gravar('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(PAGINAS).map(p => `<url><loc>${OFICIAL}${p.url}</loc><lastmod>${HOJE}</lastmod></url>`).join('\n')}\n</urlset>\n`);
    gravar('llms.txt', ler(path.join(RAIZ, 'llms.txt')).replace(/## Páginas[\s\S]*$/, `## Páginas\n- [Site](${OFICIAL})\n- [Calendário de recebimento itinerante](${OFICIAL}calendario_ardefa.html)\n- [História da ARDEFA](${OFICIAL}historia.html)\n- [Dúvidas sobre a devolução](${OFICIAL}#duvidas)\n- [Mapa e contato](${OFICIAL}#mapa)\n`));
  }
  console.log(`${SAIDA}\n${usadas.size} imagens: ${(antes / 1e6).toFixed(1)} MB -> ${(depois / 1e6).toFixed(1)} MB`);
})().catch(e => { console.error(e.message); process.exit(1); });

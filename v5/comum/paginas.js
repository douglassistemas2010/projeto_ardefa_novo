/* Gerado por ferramentas/gerar-paginas.cjs a partir da V5: não editar aqui. */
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
    const limpa = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(), cs = $$('.local').map(e => [e, limpa(e.textContent)]);
    $('#q').addEventListener('input', e => { const q = limpa(e.target.value); let n = 0; cs.forEach(([el, tx]) => { const ok = tx.includes(q); el.hidden = !ok; n += ok; }); $('#q-n').textContent = q ? n + (n === 1 ? ' localidade encontrada' : ' localidades encontradas') : ''; $('#vazio').hidden = n > 0; });
  }

  if ($('#tanque')) {
  /* ---------- tríplice lavagem: a demonstração roda em ciclo enquanto está na tela; tocar em um passo ou pausar assume o controle ---------- */
  {
    const tq = $('#tanque'), ol = $('#passos'), bs = $$('button', ol), aro = $('#aro'), selo = $('#selo'), bp = $('#lava-p');
    const NOMES = ['Esvaziar', 'Lavar e agitar', 'Repetir 3 vezes', 'Perfurar'], DUR = [4600, 6800, 7800, 5200];
    let i = 0, auto = !parado, visto = false, fila = [], anel;
    const em = (ms, fn) => fila.push(setTimeout(fn, ms)), pose = q => { tq.dataset.q = q; }, enche = v => tq.style.setProperty('--enche', v);
    const CENAS = [
      () => { selo.textContent = 'No tanque do pulverizador'; enche(.15); pose('resto'); em(700, () => { pose('verte'); enche(.4); }); em(3300, () => pose('pinga')); },
      () => { selo.textContent = 'Água limpa até ¼'; pose('vazio'); em(500, () => pose('enche')); em(1900, () => pose('tampa')); em(2500, () => { pose('agita'); for (let s = 30; s >= 0; s--) em((30 - s) * 118, () => { selo.textContent = s ? `Agite: ${s} s` : 'Pronto: 30 s'; }); }); em(6100, () => pose('tampa')); },
      () => { enche(.4); pose('cheio'); [1, 2, 3].forEach(v => { const t = 500 + (v - 1) * 2400; em(t - 400, () => { selo.textContent = `Enxágue ${v} de 3`; }); em(t, () => { pose('verte'); enche(.4 + v * .2); }); em(t + 1500, () => pose(v < 3 ? 'cheio' : 'pinga')); }); },
      () => { selo.textContent = 'Com a tampa'; pose('vazio'); em(900, () => pose('fura')); em(2700, () => { selo.textContent = 'Pronta para devolver'; }); },
    ], FINAL = ['verte', 'tampa', 'verte', 'furada'], TXT = ['No tanque do pulverizador', 'Agite por 30 s', '3 enxágues', 'Pronta para devolver'];
    const toca = k => {
      i = k; fila.forEach(clearTimeout); fila = []; tq.dataset.p = i + 1; ol.style.setProperty('--t', DUR[i] + 'ms'); ol.classList.toggle('anda', auto && visto);
      bs.forEach((b, n) => b.setAttribute('aria-pressed', n === i)); $('#lava-n').textContent = `Passo ${i + 1} de 4`; $('#lava-t').textContent = NOMES[i];
      if (parado) { pose(FINAL[i]); selo.textContent = TXT[i]; aro.style.strokeDashoffset = 75 - i * 25; return; }
      CENAS[i](); anel?.cancel(); anel = aro.animate([{strokeDashoffset: 100}, {strokeDashoffset: 0}], {duration: DUR[i], fill: 'forwards'});
      em(DUR[i], () => { if (auto) toca((i + 1) % 4); });
    };
    const modo = a => { auto = a; ol.classList.toggle('anda', a && visto); bp.setAttribute('aria-label', a ? 'Pausar a demonstração' : 'Continuar a demonstração'); $('path', bp).setAttribute('d', a ? 'M9 6v12M15 6v12' : 'M8 5l11 7-11 7z'); };
    bs.forEach((b, k) => b.addEventListener('click', () => { modo(false); tq.classList.remove('dorme'); toca(k); }));
    bp.addEventListener('click', () => { modo(!auto); tq.classList.toggle('dorme', !auto); if (auto) toca(i); else { fila.forEach(clearTimeout); fila = []; anel?.pause(); } });
    if (parado) { bp.hidden = true; toca(0); }
    else new IntersectionObserver(([e]) => { visto = e.isIntersecting; if (!auto) return; tq.classList.toggle('dorme', !visto); if (visto) toca(i); else { fila.forEach(clearTimeout); fila = []; anel?.pause(); ol.classList.remove('anda'); } }, {threshold: .3}).observe(tq);
  }

  }

  /* ---------- assinatura: o nome se decifra ao aparecer e ao passar o mouse; a luz só roda em tela ---------- */
  if (!parado) {
    const dd = $('.dd-assinatura'), nm = $('.dd-nome'), ps = [$('span', nm), $('i', nm)], cs = ps.map(p => p.textContent), sinais = '<>/{}[]=+01'; let roda = 0;
    const decifra = () => {
      if (roda) return; const t0 = performance.now(), n = cs.join('').length; nm.style.width = nm.offsetWidth + 'px'; nm.style.whiteSpace = 'nowrap';
      const passo = agora => { const feito = (agora - t0) / 75 - 3; let k = 0; ps.forEach((p, i) => { p.textContent = [...cs[i]].map(c => k++ <= feito ? c : sinais[Math.random() * sinais.length | 0]).join(''); }); if (feito < n) roda = requestAnimationFrame(passo); else { roda = 0; ps.forEach((p, i) => p.textContent = cs[i]); nm.style.width = ''; } };
      roda = requestAnimationFrame(passo);
    };
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !dd.classList.contains('dd-liga')) decifra(); dd.classList.toggle('dd-liga', e.isIntersecting); }, {threshold: .6}).observe(dd);
    dd.addEventListener('pointerenter', decifra);
  }

})();

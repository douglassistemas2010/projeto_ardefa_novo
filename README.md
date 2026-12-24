# ARDEFA · nova versão do site (página única)

Remodelagem do site institucional da **ARDEFA** (Associação Regional Oeste Paranaense de Distribuidores de Defensivos Agrícolas, Palotina-PR).

> **Este repositório é a prévia.** Endereço: https://douglassistemas2010.github.io/projeto_ardefa_novo/ (com `noindex`, para não aparecer no Google).
> O site no ar (ardefa.com.br) continua sendo publicado pelo repositório `Ardefa`, que não é alterado por aqui.
> O arquivo `CNAME` foi renomeado para `CNAME.original` de propósito, para nunca apontar o domínio para esta cópia.

## Versões guardadas

| Versão | Onde fica | O que é |
|---|---|---|
| V2 | `index.html` (raiz) | Repaginada de 19/12/2026 |
| V3 | `v3/` | Nova roupagem de 23/12/2026: vidro, cores do dia no campo, painel de impacto com gráficos animados |
| V4 | `v4/` | A versão anterior à V2 (29/11/2026), recuperada da etiqueta `v1-previa` |
| V5 | `v5/` | Mescla de 23/12/2026: abertura, equipe e presidente da V4 com painel, etapas, lavagem e calendário da V3 |

V3, V4 e V5 usam as imagens de `assets/`, e a V5 usa também `v3/img/` e `v3/fontes/`: não apagar nem renomear essas pastas. Cada versão tem o próprio calendário e os próprios números; ao atualizar um dado, atualizar na versão escolhida.

## Estrutura

```
/
├── index.html            # o site inteiro (HTML + CSS + JS em um único arquivo)
├── assets/site/          # o que a página usa: fontes, fotos e logos já leves
├── assets/img/           # imagens de origem (a página só usa fundosite.jpg, na prévia de link)
├── favicon*, apple-touch-icon.png
├── robots.txt, sitemap.xml
├── googlef54cb41774c6646a.html   # verificação do Google Search Console
├── CNAME.original        # domínio do site oficial (desativado nesta cópia)
└── _site_antigo/         # site original
```

A versão anterior desta prévia está na etiqueta `v1-previa` do Git.

## Seções da página

Início (com a central aberta ou fechada na hora) · Por onde começar · O caminho da embalagem (5 etapas que acompanham a rolagem) · Tríplice lavagem · Impacto (gráfico de 2002 a 2025 e por material) · Calendário itinerante (busca, mês, próximo atendimento, impressão) · Quem somos, marcos e presidentes · Associados e parceria · Fotos e vídeos · Dúvidas · Contato, mapa e equipe.

## Como atualizar

- **Calendário:** no fim do `index.html`, edite o bloco `<script type="application/json" id="calData">`. Cada linha é um atendimento: `data` (AAAA-MM-DD), `equipe`, `saida`, `inicio`, `local`, `unidade` e `fim`. Atualize também o campo `semestre`. O site calcula sozinho o próximo atendimento e marca as datas já realizadas.
- **Gráfico de impacto:** listas `ANOS` (quilos por ano, a partir de 2002) e `MATERIAIS` (quilos por material) no script.
- **Associados, fotos, vídeos e textos:** direto no HTML da seção. Imagem nova entra em `assets/site/` em WebP, já no tamanho de uso.

## Tecnologia

HTML, CSS e JavaScript puros, sem bibliotecas nem etapa de build. Fonte Archivo hospedada junto do site. Os efeitos de rolagem são em CSS e não atrapalham navegador antigo nem quem usa "reduzir movimento". Para abrir rápido, o script só trabalha depois que a página aparece, e as seções distantes e o mapa só são montados quando a pessoa chega perto.

## Favicon, buscas e redes (V5)

- Ícones, manifesto e imagem de compartilhamento: `assets/marca/` (o "FA" da logo, redesenhado em vetor).
- No `<head>` da V5: título, descrição, prévia de link (Open Graph) e dados estruturados (organização e central, dúvidas, tríplice lavagem). As próximas datas do calendário viram eventos sozinhas.
- `llms.txt`: resumo em texto para assistentes de IA. `robots.txt` libera buscadores e IAs. `sitemap.xml` lista a página e as fotos.
- Ao mudar telefone, horário, dúvidas, associados ou números, mudar também nos dados estruturados e no `llms.txt`: precisam dizer o mesmo que a página.

- Páginas próprias para busca: `v5/onde-devolver/`, `v5/calendario-itinerante/` e `v5/triplice-lavagem/`. São geradas: ao mudar calendário, telefone ou estilo na V5, rodar `node ferramentas/gerar-paginas.cjs`. Não editar o que está nelas nem em `v5/comum/`.

## Site atual melhorado (`oficial/`)

Cópia do site que está hoje em ardefa.com.br, com o mesmo visual e estes consertos: título, descrição, prévia de link e dados estruturados por página; imagens em WebP (54,7 MB para 3,6 MB); menu do celular e do tablet (o arquivo no ar está cortado no fim); e-mail do rodapé; seção de dúvidas; favicon leve; sitemap sem repetição.

- Gerada por `node ferramentas/melhorar-oficial.cjs` a partir de `_site_antigo/`. Não editar `oficial/` à mão.
- Para o endereço oficial: `node ferramentas/melhorar-oficial.cjs --final <pasta>` (sem `noindex`, com robots, sitemap e llms). Copiar por cima do site, sem apagar `imagens/`, `CNAME` nem o arquivo de verificação do Google. Só com autorização do Douglas.

## Ir para o endereço oficial (só com autorização do Douglas)

1. Tirar a linha `noindex` da versão escolhida e das três páginas (no gerador).
2. Trocar `https://douglassistemas2010.github.io/projeto_ardefa_novo/v5/` e depois `https://douglassistemas2010.github.io/projeto_ardefa_novo/` por `https://ardefa.com.br/`.
3. Se a V5 for para a raiz, trocar `../` por caminho da raiz e, no `site.webmanifest`, o `start_url` por `/`.
4. Copiar junto `robots.txt`, `sitemap.xml`, `llms.txt`, `assets/` e `googlef54cb41774c6646a.html`; conferir se o oficial usa com ou sem `www`.
5. No Google Search Console: enviar o sitemap e pedir a indexação. No Perfil da Empresa no Google: conferir endereço, horário, telefone, fotos e o link do site. No Bing Webmaster Tools: importar do Search Console.

© ARDEFA · Desenvolvido por Douglas.dev

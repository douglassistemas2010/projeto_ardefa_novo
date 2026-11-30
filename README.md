# ARDEFA · nova versão do site (página única)

Remodelagem completa do site institucional da **ARDEFA** (Associação Regional Oeste Paranaense de Distribuidores de Defensivos Agrícolas, Palotina-PR).

> **Este repositório é uma cópia de trabalho privada, sem hospedagem.**
> O site no ar (ardefa.com.br) continua sendo publicado pelo repositório `Ardefa`, que não é alterado por aqui.
> O arquivo `CNAME` foi renomeado para `CNAME.original` de propósito, para nunca apontar o domínio para esta cópia.

## Estrutura

```
/
├── index.html            # o site inteiro (HTML + CSS + JS em um único arquivo)
├── assets/img/           # imagens otimizadas (≈6 MB, antes ≈58 MB)
│   └── associados/       # logos das 16 empresas associadas
├── favicon*, apple-touch-icon.png
├── robots.txt, sitemap.xml
├── googlef54cb41774c6646a.html   # verificação do Google Search Console
├── CNAME.original        # domínio do site oficial (desativado nesta cópia)
└── _site_antigo/         # versão anterior (index, história, calendário e imagens originais)
```

## Seções da página

Início (com status "aberto/fechado" da central) · Números · Acesso rápido · Nossa história e presidentes · Como funciona (5 etapas) e tríplice lavagem · Impacto (gráfico anual 2002–2025 e por material) · Calendário itinerante (busca, filtro por mês, próximo atendimento) · Associados · Parceria inpEV / Campo Limpo · Galeria · Vídeos · Dúvidas frequentes · Equipe e contato.

## Como atualizar

- **Calendário:** no fim do `index.html`, edite o bloco `<script type="application/json" id="calData">`. Cada linha é um atendimento: `data` (AAAA-MM-DD), `equipe`, `saida`, `inicio`, `local`, `unidade` e `fim`. Atualize também o campo `semestre`. O site calcula sozinho o próximo atendimento e marca as datas já realizadas.
- **Gráfico de impacto:** lista `YEARS` (kg por ano, a partir de 2002) e `MATS` (kg por material) no script.
- **Associados, galeria e etapas:** listas `LOGOS`, `PHOTOS` e `STEPS` no script.

## Tecnologia

HTML, CSS e JavaScript puros, sem bibliotecas nem etapa de build. Fontes Inter e Sora (Google Fonts) e ícones SVG embutidos. Os vídeos abrem direto no YouTube (no celular, no aplicativo) e o mapa só carrega quando a pessoa chega perto dele; os botões de rota abrem o app de mapas. Inclui SEO (meta tags, Open Graph e dados estruturados), acessibilidade (navegação por teclado, contraste e respeito a "reduzir movimento") e versão de impressão do calendário.

Para ver: abra o `index.html` no navegador.

© ARDEFA · Desenvolvido por Douglas

# Space Typing — Landing Page

Landing page oficial do **Space Typing**, jogo educativo de digitação com batalha espacial.
Feita em **Angular 22**, com tema espacial escuro, animações, demo jogável no navegador e
download do executável para Windows.

## O que tem na página

- Hero com prévia animada do jogo e chamada para download
- Demo interativa de digitação: naves, combo, precisão, PPM, vidas e pontuação em tempo real
- Seções de recursos, como jogar, tipos de naves, fases e ranking local
- Download funcional do `SpaceTyping.exe` (arquivo em `public/downloads/`)
- FAQ em accordion, layout responsivo e navegação mobile
- Starfield em canvas e revelações suaves no scroll

## Rodar localmente

Pré-requisitos: Node.js 20+ e npm.

```bash
npm install
npm start
```

Acesse `http://localhost:4200`.

## Build de produção

```bash
npm run build
```

O build sai em `dist/space-typing-landing/browser`. Basta publicar essa pasta em qualquer
servidor estático (Netlify, Vercel, GitHub Pages, IIS, Nginx etc.).

> Se publicar em um subdiretório, ajuste o `<base href="/">` em `src/index.html`.

## Testes

```bash
npm test -- --watch=false
```

## Estrutura

```text
src/
  app/
    components/
      navbar/       # navegação fixa + menu mobile
      hero/         # primeira dobra e mockup animado do jogo
      features/     # diferenciais do jogo
      demo/         # demo interativa de digitação
      how-to/       # passo a passo e controles
      ships/        # tipos de naves inimigas
      phases/       # fases interativas da campanha
      ranking/      # ranking local com abas
      download/     # CTA e checklist de download
      faq/          # perguntas frequentes
      footer/       # rodapé
      ship-icon/    # SVGs das naves
    core/
      starfield.ts       # fundo de estrelas em canvas
      reveal.directive.ts # animação de entrada no scroll
    data/
      game-data.ts  # naves, fases, ranking e FAQ
    app.ts / app.html / app.css
  styles.css        # design system global (cores, fontes, botões, seções)
public/
  downloads/
    SpaceTyping.exe # executável distribuído pela landing
  favicon.svg
```

## Atualizar o executável

O download aponta para `public/downloads/SpaceTyping.exe`. Quando o jogo for recompilado,
substitua esse arquivo pelo novo build:

```powershell
Copy-Item ..\JogoDigitar\dist\SpaceTyping.exe public\downloads\SpaceTyping.exe -Force
```

Se o tamanho mudar, atualize também o texto “14,3 MB” em
`src/app/components/download/download.html`.

## Personalização rápida

- **Cores e fontes:** variáveis no topo de `src/styles.css`
- **Textos das seções:** templates em `src/app/components/*/*.html`
- **Naves, fases, ranking e FAQ:** `src/app/data/game-data.ts`
- **SEO e metadados:** `src/index.html`
- **Identidade do jogo:** tema baseado em `JogoDigitar/spacetyping/ui/theme.py`

## Observações

- As fontes Orbitron, Space Grotesk e JetBrains Mono são carregadas do Google Fonts.
  Sem internet, o navegador usa as fontes de fallback.
- A demo não envia nem salva dados; é apenas uma amostra no navegador.
- O executável é o jogo desktop offline e mantém seus registros localmente no PC.
#

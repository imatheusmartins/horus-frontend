# Identidade visual: Hórus

## Onde está cada coisa

- **`src/assets/brand/`** (esta pasta): logos em SVG para usar nos componentes. São vetoriais e o texto já está convertido em curvas, então não dependem da fonte Inter.
  - `horus-logo.svg`: logo com o slogan, para fundo claro.
  - `horus-logo-sem-slogan.svg`: logo sem o slogan, para o cabeçalho e a barra de navegação.
  - `-branca`: as mesmas duas versões, para fundo escuro (`#0B1F3A`).
  - `horus-simbolo.svg` / `horus-simbolo-branco.svg`: só o símbolo.
  - `horus-icone-app.svg`: símbolo sobre um quadrado azul-marinho com cantos arredondados.
- **`public/`**: favicons, `apple-touch-icon.png`, ícones Android e `site.webmanifest`, já referenciados no `index.html`.

## Uso nos componentes

```tsx
import logoHorus from "@/assets/brand/horus-logo-sem-slogan.svg";

<img src={logoHorus} alt="Hórus" height={40} />
```

## Cores

| Uso | Hex |
|---|---|
| Azul-marinho (texto e fundo escuro) | `#0B1F3A` |
| Ciano (início do degradê) | `#22D3C5` |
| Azul (fim do degradê) | `#2563EB` |
| Cinza do slogan | `#5B6B82` |
| Ponto claro (disco óptico) | `#FFF3D6` |

## Regras

- Nos favicons de 16 e 32 px, o símbolo foi simplificado (sem o anel cinza nem o arco interno) para continuar legível em tamanho tão pequeno.
- Deixe uma margem livre em volta da logo de pelo menos metade da altura do símbolo.
- Não estique, não gire e não troque as cores da logo.

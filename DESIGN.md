# DESIGN.md — Portfólio Higor Samuel

Direção visual **Caldera × Monopo**, paleta **Ember / Pumice**: ritmo editorial e tipografia monumental (Monopo) com um único gesto gráfico halftone (Caldera) no hero. Referências: `DESIGN (1).md` (Monopo) e `DESIGN (2).md` (Caldera).

## Princípios

- **Tipografia como imagem.** Anton em caixa-alta, tamanhos enormes, entrelinha ~0.9. DM Sans 500 para o texto corrido.
- **Um gesto gráfico.** O halftone (pontos Ember que crescem sobre um degradê Plasma → Ember) vive só no hero. Raio grande, violeta e pills ficam restritos a ele.
- **Resto da página é editorial e reto.** Raio 0, sem cards, sem sombras; imagens de projeto como protagonistas, separadores pontilhados, seções alternando Pumice e Limestone.
- **Identidade apenas em texto.** A logo pessoal antiga foi retirada do cabeçalho, do rodapé e do favicon. Header e footer exibem somente **Higor Samuel** em Anton; nenhum símbolo novo foi criado.

## Tokens

| Token | Valor | Uso |
| --- | --- | --- |
| `--ember` | `#fc5000` | Hero, faixa de contato, sublinhados e seleção |
| `--plasma` | `#524ae9` | Topo do degradê do hero (somente ali) |
| `--pumice` | `#e2e2df` | Fundo da página e do cabeçalho |
| `--limestone` | `#f7f6f2` | Seções alternadas, selo do hero |
| `--obsidian` | `#070607` | Texto, botões, rodapé |
| `--muted` / `--muted-on-dark` | `#4b4a47` / `#b9b8b3` | Texto secundário (contraste AA) |

Fontes hospedadas em `assets/fonts/` (Anton e DM Sans, licença SIL OFL, subsets latin e latin-ext, `font-display: swap`, preload das duas principais).

## Estrutura da página

1. **Cabeçalho** sticky: nome em texto + navegação; ≤ 860px vira botão de menu com overlay em tela cheia (links em Anton gigante).
2. **Hero**: painel com halftone (filtro SVG limiarizado), selo giratório “role para ver os projetos”, nome em escala monumental, função, resumo e dois botões.
3. **Projetos** (7; Doce Docer em primeiro, rotulado como teste experimental não vendido): grade de 12 colunas alternando lados; link esticado único por projeto; zoom suave da imagem no hover/foco. Doce Docer (`.project--featured`, `#projeto-doce-docer`) é o projeto principal: no desktop a imagem ocupa toda a grade, com título gigante à esquerda e texto + CTA à direita; no mobile empilha. Prioridade vem só de escala e layout (sem selo); o CTA principal do hero aponta para ele.
4. **Sobre mim** e **Formação** (Limestone / Pumice): divisão 12 colunas, empilhada no mobile.
5. **Tecnologias** (14): lista plana de 4/3/2 colunas, sem caixas.
6. **Contato**: faixa Ember com e-mail, WhatsApp, GitHub e LinkedIn.
7. **Rodapé**: nome em Anton monumental, direitos e “Voltar ao topo”.

## Acessibilidade e movimento

- HTML semântico, skip link, foco visível de 3px (invertido no rodapé), alvos ≥ 44px.
- Texto sobre Ember/Pumice em Obsidian (contraste alto); `muted` usado só sobre Pumice/Limestone.
- Movimento: entrada do nome do hero e rotação lenta do selo, ambos desligados com `prefers-reduced-motion: reduce` (transições reduzidas a ~0). Sem JS o conteúdo permanece totalmente visível.
- Overflow horizontal: `body { overflow-x: clip }` como guarda (não quebra `position: sticky`); verificado sem overflow em 375, 390, 414, 768, 860, 861 e 1440px, inclusive com o menu aberto.

## Breakpoints

`1100px` (tecnologias em 3 colunas) · `860px` (menu mobile, projetos e seções empilhados, tecnologias em 2 colunas, contatos em bloco) · `700px` (nome do hero em duas linhas, rodapé em coluna) · `420px` (ajustes finos).

## Assets

`assets/logo-full.svg`, `white-logo-full.svg`, `icon.svg` e demais arquivos da identidade antiga **permanecem no repositório**, mas não são referenciados pelo HTML. O favicon é um `data:,` vazio para evitar requisição 404 a `/favicon.ico`.

## Fora do escopo visual

`main.js` (menu, foco, inert) pertence a Lastro; contratos de seletores preservados: `.menu-icon`, `.menu-overlay`, `.mobile-menu`, classes `open`/`active`/`no-scroll`, breakpoint 860/861px.

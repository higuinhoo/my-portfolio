# Portfólio Higor Samuel

Site estático (HTML, CSS e JavaScript para navegação) de Higor Samuel, web developer e estudante de Engenharia de Software na UCB. Sem framework, backend ou build.

Branch do redesign: `style/portfolio-caldera-monopo`. Decisões visuais em [DESIGN.md](DESIGN.md).

## Estrutura

```
index.html          página única
styles/reset.css    reset enxuto
styles/global.css   tokens, fontes e todos os componentes
main.js             menu mobile, foco e inert (mantido por Lastro)
assets/fonts/       Anton e DM Sans (woff2, SIL OFL)
assets/projects/    capturas dos 7 projetos
assets/technologies/ ícones das 14 tecnologias
```

Os arquivos de logo antigos em `assets/` (`logo-full.svg`, `white-logo-full.svg`, `icon.svg` etc.) foram mantidos, mas não são mais usados: cabeçalho e rodapé exibem apenas o nome em texto e o favicon foi removido.

## Rodar localmente

```powershell
& 'C:/Users/agare/AppData/Local/Google/Cloud SDK/google-cloud-sdk/platform/bundledpython/python.exe' -m http.server 4173 --bind 127.0.0.1
```

Execute na pasta do repositório e abra <http://127.0.0.1:4173>. Em outro computador com Python no PATH, basta `python -m http.server 4173`.

As licenças das fontes locais estão em `assets/fonts/OFL-Anton.txt` e `assets/fonts/OFL-DM-Sans.txt` (origem: Google Fonts).

## Conteúdo preservado

7 projetos, 14 tecnologias, formação, sobre mim e contatos (e-mail, WhatsApp, GitHub, LinkedIn). Doce Docer (primeiro da lista) é um projeto experimental de teste de design e desenvolvimento, não vendido; o site informa isso no texto visível.

## Verificação

Revisão independente de Vigia aprovada para avaliação do usuário. Checagem headless com Playwright e Chromium: sem overflow horizontal em 375, 390, 768, 860, 861 e 1440px; menu mobile com foco inicial, Tab/Shift+Tab, Escape, âncoras e resize; conteúdo disponível sem JavaScript e redução de movimento respeitada; sem imagens quebradas, recursos locais 404 ou exceções no console. A implementação visual também foi conferida em capturas de desktop e celular. Esses testes não substituem validação em dispositivos e navegadores adicionais.

A versão permanece local na branch de redesign para revisão antes de publicação.

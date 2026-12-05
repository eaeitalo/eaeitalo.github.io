# Portfólio — Italo Henrique

Site pessoal estático, com foco em desenvolvimento back-end, projetos autorais e apresentação profissional.

## Tecnologias
- HTML5, CSS3 e JavaScript (ES Modules)
- GSAP + ScrollTrigger para transições discretas
- Three.js para a composição de conexões no hero
- Manrope (texto) e Sora (títulos)
- Ícones monocromáticos da Simple Icons, invertidos conforme o tema
- GitHub Pages

## Executar localmente
Abra a pasta no VS Code e execute `index.html` com a extensão **Live Server**.

Alternativa com Python:

```bash
python -m http.server 5500
```

Depois acesse `http://localhost:5500`.

## Estrutura

```text
portfolioih/
├── index.html
├── style.css
├── script.js
├── scene.js
├── icons/
└── assets/
    ├── favicon.png                 # caricatura do rosto na aba do navegador
    ├── italo-avatar-head.png       # caricatura do rosto no cabeçalho
    ├── italo-character-full.png    # caricatura de corpo inteiro, com transparência
    └── italo-portrait-vignette.png # fotografia real com vinheta alfa e rosto centralizado
```

## Identidade visual
- Tema escuro preto como padrão; tema claro opcional com preferência salva no navegador.
- Não há indicadores numéricos nas seções.
- Azul aparece com moderação em links, detalhes e estados de interação.
- A fotografia real é a identificação principal do About; a caricatura de corpo inteiro aparece ampliada no hero, sobre um batsinal discreto.
- A caricatura de rosto é usada no favicon e na marca do cabeçalho.
- Os ícones das tecnologias ficam brancos no tema escuro e pretos no tema claro.
- A prévia do ATM Simulator é construída com HTML/CSS local; não depende de imagem externa.

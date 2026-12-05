# Portfólio — Italo Henrique

Portfólio pessoal estático com foco em desenvolvimento back-end, projetos autorais e experiências práticas.

## Stack
- HTML5, CSS3 e JavaScript
- GSAP + ScrollTrigger para motion e transições
- Three.js para uma composição abstrata de conexões
- Manrope para tipografia
- GitHub Pages para hospedagem

## Rodar localmente
Abra o projeto no VS Code e use a extensão Live Server. Também é possível executar:

```bash
python -m http.server 5500
```

Depois acesse `http://localhost:5500`.

## Estrutura
```
portfolioih/
├── index.html
├── style.css
├── script.js
├── scene.js
├── icons/                 # SVGs de tecnologia já existentes no repositório
└── assets/
    ├── favicon.png
    ├── italo-portrait.webp
    └── italo-character.webp
```

## Publicação
O site está preparado para GitHub Pages, usando a raiz da branch `main`.

## Notas
- O retrato principal foi recortado da foto enviada para destacar Italo.
- A caricatura aparece somente como elemento secundário.
- O Three.js não simula um personagem 3D: ele renderiza uma estrutura abstrata de conexões.
- O site respeita a preferência do navegador por movimento reduzido e oferece uma opção de tema claro.

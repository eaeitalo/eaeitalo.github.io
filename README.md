# Portfólio — Italo Henrique

Portfólio pessoal estático com foco em desenvolvimento back-end, projetos autorais e experiências práticas.

## Stack
- HTML5, CSS3 e JavaScript
- GSAP + ScrollTrigger para transições e animações
- Three.js para uma composição abstrata de conexões
- Manrope para tipografia
- GitHub Pages para hospedagem

## Rodar localmente
Abra a pasta no VS Code e execute com Live Server. Alternativamente:

```bash
python -m http.server 5500
```

Acesse `http://localhost:5500`.

## Estrutura
```
portfolioih/
├── index.html
├── style.css
├── script.js
├── scene.js
├── icons/                 # Ícones originais do projeto
└── assets/
    ├── favicon.png
    ├── italo-portrait.webp
    └── italo-character-full.png
```

## Publicação
O projeto está preparado para GitHub Pages na raiz da branch `main`.

## Notas
- O tema escuro é o padrão; o tema claro só é ativado manualmente pelo visitante.
- A caricatura aparece como elemento secundário na seção Sobre, sem simular um modelo 3D que não existe.
- O Three.js renderiza uma estrutura abstrata de conexões.
- As animações respeitam a preferência do navegador por movimento reduzido.

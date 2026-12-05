# Portfólio de Nathan Fernandes

Este é o portfólio do Nathan Fernandes, desenvolvedor full stack focado em criar soluções práticas, multifuncionais e eficientes para problemas reais.

Aqui você encontra projetos variados, desde aplicações desktop em C# até sistemas web com Flask, Node.js e React, além de automações e integrações com APIs.

---

## Principais Tecnologias

- C#  
- Python  
- Flask  
- Node.js  
- React  
- SQLite / MySQL
- Power BI
- HTML, CSS, JavaScript  

---

## Características

- Design moderno e minimalista  
- Interface responsiva, adaptável para dispositivos móveis e desktops  
- Foco em usabilidade e funcionalidade real  
- Projetos com código aberto disponíveis para estudo e colaboração  

---

## Estrutura e manutenção

- `index.html` + `js/script.js` + `css/style.css`: página principal (Sobre, Projetos, Tecnologias).
- `js/projetos.js`: **fonte única** de dados dos projetos. Os cards da home e as páginas de detalhes são gerados a partir dele.
- `projeto.html` + `js/projeto.js` + `css/projeto.css`: página de detalhes, acessada por `projeto.html?id=<id-do-projeto>`.

### Adicionar prints a um projeto

1. Salve as imagens em `imagens/projetos/<id>/` (ex.: `imagens/projetos/fortis/pedidos.png`).
2. No `js/projetos.js`, preencha o campo `prints` do projeto:

```js
prints: [
  { src: 'imagens/projetos/fortis/home.png', legenda: 'Dashboard de vendas' },
  { src: 'imagens/projetos/fortis/pedidos.png', legenda: 'Lista de pedidos' }
]
```

### Adicionar um novo projeto

Copie um bloco existente em `window.PROJETOS`, troque o `id` (usado na URL) e preencha os campos. Use `repoPrivado: true` para repositórios privados e `capaTipo: 'logo'` quando a capa for um logo.

---

## Links

- [GitHub](https://github.com/Nathan-Dev-udia)
- [LinkedIn](https://www.linkedin.com/in/nathan-fernandes-93761a179/)
- [Beecrowd](https://judge.beecrowd.com/pt/profile/595071)
- [Portfólio](https://nathan-dev-udia.github.io/portfolio/)

---

## Contato

Fique à vontade para entrar em contato para colaborações, dúvidas ou propostas.
Emai: nathan.dev.udia@gmail.com

---

*Este portfólio está em constante atualização, refletindo a evolução e novos projetos.*

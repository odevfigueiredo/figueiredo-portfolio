# Jonatha Figueiredo

[Portfólio em português](https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=pt) · [Portfolio in English](https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=en) · [GitHub](https://github.com/odevfigueiredo) · [LinkedIn](https://www.linkedin.com/in/jonathafigueiredo/)

Desenvolvo aplicações web e mobile, automatizo tarefas e crio serviços para redes locais. Neste portfólio, apresento projetos com capturas das interfaces, detalhes de implementação e links para o código público.

![Prévia do portfólio de Jonatha Figueiredo](public/social.png)

## Desenvolvimento

O site usa React, Vite, CSS e fontes locais. Para trabalhar no projeto com Node.js 24 e npm, execute os comandos a seguir.

```sh
npm ci
npm run dev
```

A versão de produção fica em `dist/` após `npm run build`. Para conferir essa versão, use `npm run preview`.

## Testes

```sh
npm run build
npx playwright install chromium firefox webkit
npm test
```

O Playwright abre o build local na porta 4391 com o prefixo do GitHub Pages. Feche outra prévia do Vite antes de executar os testes ou defina `TEST_URL` com a URL completa de uma prévia já aberta, incluindo a barra final. Para executar apenas no Chromium, use `npm test -- --project=chromium`.

Os testes cobrem sete larguras de tela, troca e persistência de idioma, navegação por teclado, histórico, filtros, mockups, campos de contato e verificações automáticas de acessibilidade com axe-core.

## Conteúdo e publicação

- Edite os textos em `src/data/copy.js` e os projetos e links em `src/data/portfolio.js`.
- Use `?lang=pt` ou `?lang=en` para compartilhar uma versão específica. O endereço `?lang=en#wikiai` abre diretamente o projeto WikiAI Offline.
- As telas originais ficam em `public/project-screenshots/`. As molduras de computador e celular são feitas em CSS. Os textos das capturas pertencem aos aplicativos originais.
- O retrato é uma interpretação da foto pública do perfil. As cenas de contexto em `public/images/` foram criadas com ImageGen. A marca vetorial está em `public/odevfigueiredo.svg`.
- O formulário abre o aplicativo de e-mail para revisão e envio. O site não armazena mensagens. O endereço também pode ser copiado.
- A publicação usa GitHub Pages com GitHub Actions. Cada atualização da branch `main` gera o site, executa a suíte do Chromium e publica o conteúdo de `dist/` após os testes.

## Contato

[jon.setup.comercial@gmail.com](mailto:jon.setup.comercial@gmail.com)

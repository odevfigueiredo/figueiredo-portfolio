# Jonatha Figueiredo

[Portfólio em português](https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=pt) · [Portfolio in English](https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=en) · [GitHub](https://github.com/odevfigueiredo) · [LinkedIn](https://www.linkedin.com/in/jonathafigueiredo/)

Desenvolvo aplicações web e mobile, automatizo tarefas e crio serviços para redes locais. Neste portfólio, apresento projetos com capturas das interfaces, detalhes de implementação e links para o código público.

![Prévia do portfólio de Jonatha Figueiredo](public/social.png)

## Desenvolvimento

O site usa React, Vite, Tailwind CSS, Framer Motion e fontes locais. O planeta em Three.js tem uma esfera texturizada, um anel luminoso e 14 ícones em órbita. A profundidade da esfera oculta os ícones quando passam atrás dela. Sem WebGL 2, a página mantém a órbita em CSS. A preferência do sistema por movimento reduzido pausa a órbita.

Para trabalhar no projeto com Node.js 24 e npm, execute os comandos a seguir.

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

Os testes cobrem sete larguras de tela, a cena em WebGL, o modo sem WebGL, a preferência por movimento reduzido, a troca de idioma, o teclado, o histórico, os filtros e os oito projetos com capturas reais. A suíte também verifica a acessibilidade com axe-core e intercepta o envio do formulário para que os testes não enviem e-mails.

## Conteúdo e publicação

- A apresentação e a formação estão em `src/data/copy.js`. O catálogo, as capturas e os links ficam em `src/data/catalog.js`. Os estudos de caso originais, a stack e a lista de tecnologias em órbita estão em `src/data/portfolio.js`.
- A cena é carregada sob demanda a partir de `src/planet.js`. Ela pausa quando sai da tela ou quando a aba fica oculta.
- Use `?lang=pt` ou `?lang=en` para compartilhar uma versão específica. O endereço `?lang=en#wikiai` abre diretamente o projeto WikiAI Offline.
- As telas originais ficam em `public/project-screenshots/`. As molduras de computador e celular são feitas em CSS. Os textos das capturas pertencem aos aplicativos originais.
- O retrato é uma interpretação da foto pública do perfil. As cenas de contexto em `public/images/` foram criadas com ImageGen. A marca vetorial está em `public/odevfigueiredo.svg`.
- O formulário envia nome, e-mail e mensagem ao FormSubmit. A entrega depende da ativação do destinatário no serviço. Há também um link direto para e-mail e um botão para copiar o endereço.
- A publicação usa GitHub Pages com GitHub Actions. Cada atualização da branch `main` gera o site, executa a suíte do Chromium e publica o conteúdo de `dist/` após os testes.

## Contato

[odevfigueiredo@gmail.com](mailto:odevfigueiredo@gmail.com)

<a href="https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=pt">
  <img src="docs/capa.png" width="100%" alt="Jonatha Figueiredo · Desenvolvedor full-stack · Abrir portfólio">
</a>

<p align="center">
  <a href="https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=pt"><strong>Portfólio</strong></a> ·
  <a href="README.en.md">English</a> ·
  <a href="https://www.linkedin.com/in/jonathafigueiredo/">LinkedIn</a> ·
  <a href="mailto:odevfigueiredo@gmail.com">E-mail</a>
</p>

Sou desenvolvedor full-stack no Rio de Janeiro. Crio apps e serviços que funcionam mesmo sem internet, tanto no celular quanto na rede de casa.

## Projetos em destaque

[**Survival Server**](https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=pt#survivalserver) · Mapas, arquivos e enciclopédias na rede de casa.<br>
[**WikiAI Offline**](https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=pt#wikiai) · Busca com IA no Android e acesso às fontes offline.<br>
[**FinTrack**](https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=pt#fintrack) · Receitas, despesas e metas no computador e no celular.

[Ver os oito projetos ↗](https://odevfigueiredo.github.io/figueiredo-portfolio/?lang=pt#projects)

## Sobre o site

Usei React, Vite, Tailwind CSS e Framer Motion na interface. Na [cena em Three.js](src/planet.js), os 14 ícones que orbitam o planeta representam tecnologias que usei nos projetos.

<details>
<summary><strong>Executar localmente</strong></summary>

Use Node.js 24 e npm na raiz do repositório.

```sh
npm ci
npm run dev
```

Para conferir a versão de produção, execute `npm run build` e depois `npm run preview`.

</details>

<details>
<summary><strong>Testar e publicar</strong></summary>

```sh
npm run build
npx playwright install chromium firefox webkit
npm test
```

A [suíte Playwright](tests/site.spec.js) verifica sete larguras de tela, órbita, idiomas, filtros, navegação por teclado e acessibilidade com axe-core. O teste do formulário simula o envio.

O Playwright inicia a prévia na porta 4391. Se outra prévia do Vite estiver aberta, feche-a ou defina `TEST_URL` com o endereço completo, incluindo a barra final. Para testar só no Chromium, use `npm test -- --project=chromium`.

A cada atualização de `main`, o [GitHub Actions](.github/workflows/deploy.yml) compila o site, roda os testes no Chromium e publica `dist/` no GitHub Pages se a suíte passar.

</details>

<details>
<summary><strong>Editar conteúdo e imagens</strong></summary>

- [Perfil e formação](src/data/copy.js) e [textos da interface](src/App.jsx) em português e inglês.
- [Catálogo e contato](src/data/catalog.js), [estudos de caso e tecnologias](src/data/portfolio.js).
- [Capturas reais](public/project-screenshots/) em [molduras de CSS](src/projects.css). As telas mantêm o idioma de cada aplicativo.
- [Logo vetorial](public/odevfigueiredo.svg) e [imagens de apoio](public/images/). O retrato foi estilizado a partir da foto do perfil e as cenas ilustrativas foram criadas com ImageGen.

A órbita usa CSS quando o navegador não tem WebGL 2. A animação pausa fora da tela e respeita a preferência por movimento reduzido.

O formulário encaminha nome, e-mail e mensagem ao FormSubmit. A entrega depende da ativação do endereço de destino.

</details>

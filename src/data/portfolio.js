import { personal, projects as catalog } from './catalog.js';
import { copy } from './copy.js';

const sharedProjects = {
  treasurylegends: {
    slug: 'treasurylegends',
    title: 'TreasuryLegends',
    preview: 'game',
    featured: true,
    repo: null,
    tech: ['Expo', 'React Native', 'React', 'react-native-svg', 'OCR', 'IAP'],
    year: '2026',
    code: `const forgeReceipt = async (asset) => {
  const parsed = await receiptScanner.extractInvestmentData(asset);
  const reward = progression.calculateReward(parsed.amount);

  player.addExperience(reward.xp);
  inventory.add(reward.item);
  missions.advance('investment-proof');
};`,
  },
  fintrack: {
    slug: 'fintrack',
    title: 'FinTrack',
    preview: 'finance',
    repo: 'https://github.com/odevfigueiredo/fintrack',
    tech: ['TypeScript', 'Next.js', 'React Native', 'Expo', 'Node.js', 'Prisma', 'MySQL'],
    year: '2026',
    code: `type Transaction = {
  amount: number;
  category: string;
  kind: 'income' | 'expense';
};

const balance = transactions.reduce((total, item) => {
  return item.kind === 'income' ? total + item.amount : total - item.amount;
}, 0);`,
  },
  fitplanner: {
    slug: 'fitplanner',
    title: 'FitPlanner',
    preview: 'fitness',
    repo: 'https://github.com/odevfigueiredo/fitplanner',
    tech: ['TypeScript', 'Next.js', 'React Native', 'Expo', 'Node.js', 'Express', 'Prisma', 'MySQL'],
    year: '2026',
    code: `const workoutSession = await api.sessions.create({
  workoutId,
  exercises: completedSets.map((set) => ({
    exerciseId: set.exerciseId,
    reps: set.reps,
    loadKg: set.loadKg,
    perceivedEffort: set.rpe,
  })),
});`,
  },
  etl: {
    slug: 'etl-ia-generativa-python',
    title: 'Generative AI ETL Pipeline',
    preview: 'code',
    repo: 'https://github.com/odevfigueiredo/etl-ia-generativa-python',
    tech: ['Python', 'ETL', 'GitHub Actions', 'CI'],
    year: '2026',
    code: `def transform_customer(row):
    return {
        "name": row["name"].strip().title(),
        "segment": classify_segment(row["score"]),
        "message": generate_message(row),
    }`,
  },
  skyline: {
    slug: 'skyline-oled-pegasus',
    title: 'skylineOLED Pegasus Frontend',
    preview: 'portfolio',
    repo: 'https://github.com/odevfigueiredo/skylineOLED-pegasus-frontend',
    tech: ['QML', 'JavaScript', 'Pegasus Frontend', 'UI Design'],
    year: '2026',
    code: `FocusScope {
  id: gameShelf
  Keys.onRightPressed: collectionView.incrementCurrentIndex()
  Keys.onLeftPressed: collectionView.decrementCurrentIndex()
}`,
  },
  windeckos: {
    slug: 'windeckos-script',
    title: 'WinDeckOS Script',
    preview: 'terminal',
    repo: 'https://github.com/odevfigueiredo/WinDeckOS-script',
    tech: ['Batch', 'Windows', 'Steam', 'Controller UX'],
    year: '2026',
    code: `@echo off
set STEAM_BIG_PICTURE=1
start "" "steam://open/bigpicture"
timeout /t 3 > nul
echo Controller-first session ready`,
  },
  cofrinho: {
    slug: 'cofrinho-multimoedas-java',
    title: 'Cofrinho Multimoedas',
    preview: 'dashboard',
    repo: 'https://github.com/odevfigueiredo/cofrinho-multimoedas-java',
    tech: ['Java', 'OOP', 'Console App'],
    year: '2025',
    code: `public abstract class Currency {
  protected double value;

  public abstract double convertToBrl();
  public abstract String getName();
}`,
  },
};

export const techOrbit = [
  { label: 'TypeScript', tone: 'blue' },
  { label: 'JavaScript', tone: 'yellow' },
  { label: 'React', tone: 'cyan' },
  { label: 'React Native', tone: 'blue' },
  { label: 'Node.js', tone: 'green' },
  { label: 'Python', tone: 'cyan' },
  { label: 'Java', tone: 'red' },
  { label: 'MySQL', tone: 'blue' },
];

const portfolioData = {
  pt: {
    techGroups: [
      {
        title: 'Engenharia Front-End',
        level: 'Trilha intermediária em evolução | 58%',
        summary:
          'Interfaces responsivas, componentes reutilizáveis, acabamento visual e padrões modernos com React, mantendo espaço para evolução técnica consistente.',
        items: [
          { name: 'JavaScript', value: 64 },
          { name: 'TypeScript', value: 54 },
          { name: 'HTML', value: 68 },
          { name: 'CSS', value: 64 },
          { name: 'React', value: 58 },
          { name: 'Tailwind CSS', value: 54 },
        ],
      },
      {
        title: 'Back-End & Dados',
        level: 'Trilha intermediária em evolução | 52%',
        summary:
          'APIs, scripts, fluxos de dados, fundamentos em Java, automações com Python e armazenamento relacional para funcionalidades reais.',
        items: [
          { name: 'Node.js', value: 50 },
          { name: 'Python', value: 58 },
          { name: 'Java', value: 52 },
          { name: 'MySQL', value: 46 },
          { name: 'REST APIs', value: 48 },
        ],
      },
      {
        title: 'Entrega Mobile',
        level: 'Trilha intermediária em evolução | 50%',
        summary:
          'Aplicativos multiplataforma com Expo, React Native, fluxos de dispositivo, rotinas de QA e sistemas de interface para uso prático.',
        items: [
          { name: 'React Native', value: 50 },
          { name: 'Expo', value: 48 },
          { name: 'NativeWind', value: 42 },
          { name: 'react-native-svg', value: 44 },
          { name: 'Mobile QA', value: 46 },
        ],
      },
    ],
    techCategories: [
      {
        title: 'Linguagens',
        items: ['JavaScript', 'TypeScript', 'Python', 'Java'],
      },
      {
        title: 'Front-End',
        items: ['HTML5', 'CSS3', 'React', 'Vite', 'Tailwind CSS'],
      },
      {
        title: 'Mobile',
        items: ['React Native', 'Expo', 'NativeWind', 'react-native-svg'],
      },
      {
        title: 'Back-End & APIs',
        items: ['Node.js', 'REST APIs', 'npm'],
      },
      {
        title: 'Dados',
        items: ['MySQL', 'SQLite', 'Python'],
      },
      {
        title: 'Entrega & Design',
        items: ['VS Code', 'Figma', 'Git', 'GitHub', 'Vercel'],
      },
    ],
    projects: [
      {
        ...sharedProjects.treasurylegends,
        category: 'Aplicativos Mobile',
        short:
          'RPG financeiro dark fantasy em que comprovantes de investimento validados viram XP, poder, missões, conquistas e itens colecionáveis.',
        problem:
          'Hábitos de finanças pessoais são difíceis de manter quando o progresso parece invisível e desconectado da motivação diária.',
        goal:
          'Transformar disciplina de investimento em um ciclo mobile de RPG com evolução de personagem, validação de comprovantes, recompensas, análise e base para publicação em loja.',
        features: [
          {
            title: 'Fluxo de comprovante para progressão',
            text: 'Entradas por documento, imagem e câmera alimentam uma experiência de forja que transforma comprovantes validados em progresso no app.',
          },
          {
            title: 'Economia de RPG e inventário',
            text: 'Criação de personagem, equipamentos, raridades, missões, conquistas, recompensas e sistemas de poder do jogador.',
          },
          {
            title: 'Base de publicação mobile',
            text: 'Expo SDK 54, documentação para Play Store, notificações, fluxos nativos de arquivos, hooks de OCR, base de IAP e scripts de QA.',
          },
        ],
      },
      {
        ...sharedProjects.fintrack,
        category: 'Produtos Full-Stack',
        short:
          'Aplicativo de finanças pessoais com receitas, despesas, metas, categorias, dashboards e sincronização entre web e mobile.',
        problem:
          'O controle financeiro fica confuso quando transações, metas e análises por categoria estão espalhadas em ferramentas desconectadas.',
        goal:
          'Criar um produto financeiro objetivo que organiza decisões do dia a dia com dashboards limpos e fluxos reutilizáveis em TypeScript.',
        features: [
          {
            title: 'Dashboard financeiro',
            text: 'Receitas, despesas, metas e categorias são organizadas em uma experiência fácil de analisar rapidamente.',
          },
          {
            title: 'Estrutura tipada no front-end',
            text: 'TypeScript mantém estado de domínio, modelos de UI e lógica de dashboard mais fáceis de evoluir.',
          },
          {
            title: 'Direção web e mobile',
            text: 'O projeto foi estruturado para uso de finanças pessoais em diferentes dispositivos.',
          },
        ],
      },
      {
        ...sharedProjects.fitplanner,
        category: 'Produtos Full-Stack',
        short:
          'Plataforma de planejamento de treinos com app Android, dashboard web, histórico de exercícios, evolução corporal, gráficos e API REST.',
        problem:
          'Dados de treino costumam ficar espalhados entre anotações, aplicativos e memória, dificultando acompanhar e manter a evolução.',
        goal:
          'Criar um produto fitness mobile-first com dashboard web, CRUD de treinos, histórico de exercícios, métricas corporais e visualização clara de progresso.',
        features: [
          {
            title: 'Sistema de planejamento de treinos',
            text: 'Usuários podem criar treinos com exercícios, séries, repetições, descanso, carga-alvo e tipo de treino.',
          },
          {
            title: 'Progresso e métricas corporais',
            text: 'O dashboard acompanha treinos semanais, sequência, peso, esforço, evolução corporal e gráficos.',
          },
          {
            title: 'Base full-stack de produto',
            text: 'App mobile com Expo, dashboard web em Next.js, API Express, autenticação JWT, validação com Zod, Prisma, MySQL e SQLite local.',
          },
        ],
      },
      {
        ...sharedProjects.etl,
        category: 'Dados & Automação',
        short:
          'Projeto ETL em Python com extração, transformação, carga, testes automatizados, CI e personalização de mensagens com IA generativa.',
        problem:
          'Dados brutos de clientes precisam de validação, transformação e saída útil antes de apoiar comunicações personalizadas.',
        goal:
          'Demonstrar um fluxo confiável de engenharia de dados com testes, CI e uma camada de personalização assistida por IA.',
        features: [
          {
            title: 'Fluxo ETL estruturado',
            text: 'Os dados passam por etapas de extração, transformação e carga com separação clara de responsabilidades.',
          },
          {
            title: 'Camada de personalização com IA',
            text: 'Registros processados podem alimentar mensagens geradas com mais contexto.',
          },
          {
            title: 'Base profissional de QA',
            text: 'Testes automatizados e GitHub Actions fortalecem o projeto como amostra de engenharia para portfólio.',
          },
        ],
      },
      {
        ...sharedProjects.skyline,
        category: 'Interfaces',
        short:
          'Tema OLED de alto contraste para Pegasus Frontend, com navegação limpa, pretos profundos e experiência de mídia com sensação de console.',
        problem:
          'Frontends de jogos podem ficar visualmente carregados em telas portáteis e OLED quando layout, contraste e navegação não são bem ajustados.',
        goal:
          'Criar um tema refinado, legível e amigável para controle, com aparência nativa para dispositivos OLED e bibliotecas de mídia.',
        features: [
          {
            title: 'Sistema visual pensado para OLED',
            text: 'Pretos profundos, contraste forte e movimento contido mantêm a interface imersiva sem desperdiçar espaço visual.',
          },
          {
            title: 'Navegação amigável para controle',
            text: 'A navegação prioriza leitura rápida e movimento previsível pelas coleções de jogos.',
          },
          {
            title: 'Implementação de interface em QML',
            text: 'O tema usa QML com suporte a JavaScript para construir uma experiência customizada de frontend.',
          },
        ],
      },
      {
        ...sharedProjects.windeckos,
        category: 'Sistemas',
        short:
          'Script de workflow para Windows focado em inicialização parecida com console, navegação por controle e compatibilidade com anti-cheat.',
        problem:
          'Setups de PC portátil geralmente precisam de uma inicialização mais fluida em estilo console sem perder compatibilidade com jogos de Windows.',
        goal:
          'Automatizar uma experiência Windows focada em jogos que inicia de forma limpa em um fluxo pensado para controle.',
        features: [
          {
            title: 'Inicialização em estilo console',
            text: 'O script busca simplificar o início de sessões de jogo em portáteis e setups conectados à TV.',
          },
          {
            title: 'Compatibilidade em primeiro lugar',
            text: 'Mantém a base Windows para preservar amplo suporte a jogos e anti-cheat.',
          },
          {
            title: 'Automação enxuta',
            text: 'Batch scripting mantém a configuração direta, auditável e fácil de adaptar.',
          },
        ],
      },
      {
        ...sharedProjects.cofrinho,
        category: 'Sistemas',
        short:
          'Aplicação Java de console que simula um cofrinho multimoedas com fluxos de adicionar, remover, listar e converter para BRL.',
        problem:
          'Conceitos de programação orientada a objetos ficam mais claros quando aplicados a um modelo pequeno, mas completo.',
        goal:
          'Praticar fundamentos de Java por meio de uma carteira de moedas com herança, coleções, menu e lógica de conversão.',
        features: [
          {
            title: 'Modelo orientado a objetos',
            text: 'Tipos de moeda e ações da carteira são estruturados com fundamentos de POO em Java.',
          },
          {
            title: 'Fluxo de menu no console',
            text: 'Usuários podem adicionar, remover, listar e totalizar moedas por uma interface simples de terminal.',
          },
          {
            title: 'Lógica de conversão para BRL',
            text: 'O app calcula totais em real brasileiro preservando cada entrada de moeda.',
          },
        ],
      },
    ],
  },
  en: {
    techGroups: [
      {
        title: 'Front-End Engineering',
        level: 'Intermediate growth track | 58%',
        summary:
          'Responsive interfaces, reusable components, visual polish, and modern React patterns with room for steady technical growth.',
        items: [
          { name: 'JavaScript', value: 64 },
          { name: 'TypeScript', value: 54 },
          { name: 'HTML', value: 68 },
          { name: 'CSS', value: 64 },
          { name: 'React', value: 58 },
          { name: 'Tailwind CSS', value: 54 },
        ],
      },
      {
        title: 'Back-End & Data',
        level: 'Intermediate growth track | 52%',
        summary:
          'APIs, scripts, data flows, Java fundamentals, Python automation, and relational storage for real product features.',
        items: [
          { name: 'Node.js', value: 50 },
          { name: 'Python', value: 58 },
          { name: 'Java', value: 52 },
          { name: 'MySQL', value: 46 },
          { name: 'REST APIs', value: 48 },
        ],
      },
      {
        title: 'Mobile Delivery',
        level: 'Intermediate growth track | 50%',
        summary:
          'Cross-platform apps with Expo, React Native, device flows, QA routines, and interface systems for practical use.',
        items: [
          { name: 'React Native', value: 50 },
          { name: 'Expo', value: 48 },
          { name: 'NativeWind', value: 42 },
          { name: 'react-native-svg', value: 44 },
          { name: 'Mobile QA', value: 46 },
        ],
      },
    ],
    techCategories: [
      {
        title: 'Languages',
        items: ['JavaScript', 'TypeScript', 'Python', 'Java'],
      },
      {
        title: 'Front-End',
        items: ['HTML5', 'CSS3', 'React', 'Vite', 'Tailwind CSS'],
      },
      {
        title: 'Mobile',
        items: ['React Native', 'Expo', 'NativeWind', 'react-native-svg'],
      },
      {
        title: 'Back-End & APIs',
        items: ['Node.js', 'REST APIs', 'npm'],
      },
      {
        title: 'Data',
        items: ['MySQL', 'SQLite', 'Python'],
      },
      {
        title: 'Delivery & Design',
        items: ['VS Code', 'Figma', 'Git', 'GitHub', 'Vercel'],
      },
    ],
    projects: [
      {
        ...sharedProjects.treasurylegends,
        category: 'Mobile Apps',
        short:
          'A dark-fantasy financial RPG where validated investment receipts become XP, power, missions, achievements, and collectible items.',
        problem:
          'Personal finance habits are hard to maintain when progress feels invisible and disconnected from daily motivation.',
        goal:
          'Turn investment discipline into a mobile RPG loop with character progression, receipt validation, rewards, analytics, and a publishing-ready foundation.',
        features: [
          {
            title: 'Receipt-to-progression flow',
            text: 'Document, image, and camera inputs feed a Forge experience that turns validated receipts into in-app progress.',
          },
          {
            title: 'RPG economy and inventory',
            text: 'Character creation, equipment, rarity tiers, missions, achievements, rewards, and player power systems.',
          },
          {
            title: 'Mobile publishing foundation',
            text: 'Expo SDK 54, Play Store support docs, notifications, native file flows, OCR hooks, IAP base, and QA scripts.',
          },
        ],
      },
      {
        ...sharedProjects.fintrack,
        category: 'Full-Stack Products',
        short:
          'Personal finance app with income, expenses, goals, categories, dashboards, and mobile/web synchronization.',
        problem:
          'Budget tracking gets messy when transactions, goals, and category insights are spread across disconnected tools.',
        goal:
          'Create a focused finance product that organizes daily money decisions through clean dashboards and reusable TypeScript flows.',
        features: [
          {
            title: 'Finance dashboard',
            text: 'Income, expenses, goals, and categories are organized into a scanning-friendly product experience.',
          },
          {
            title: 'Typed front-end structure',
            text: 'TypeScript keeps domain state, UI models, and dashboard logic easier to evolve.',
          },
          {
            title: 'Web and mobile direction',
            text: 'The project is structured for personal finance usage across different device contexts.',
          },
        ],
      },
      {
        ...sharedProjects.fitplanner,
        category: 'Full-Stack Products',
        short:
          'Workout planning platform with Android app, web dashboard, exercise history, body progress, charts, and REST API.',
        problem:
          'Training data is usually scattered between notes, gym apps, and memory, making progression hard to see and maintain.',
        goal:
          'Create a mobile-first fitness product with a web dashboard, workout CRUD, exercise history, body metrics, and clear progress visualization.',
        features: [
          {
            title: 'Workout planning system',
            text: 'Users can create workouts with exercises, sets, reps, rest time, target load, and training type.',
          },
          {
            title: 'Progress and body metrics',
            text: 'The dashboard tracks weekly workouts, streaks, weight, effort, body progress, and chart-based evolution.',
          },
          {
            title: 'Full-stack product base',
            text: 'Expo mobile app, Next.js web dashboard, Express API, JWT authentication, Zod validation, Prisma, MySQL, and local SQLite.',
          },
        ],
      },
      {
        ...sharedProjects.etl,
        category: 'Data & Automation',
        short:
          'Python ETL project with extraction, transformation, loading, automated tests, CI, and generative AI message personalization.',
        problem:
          'Raw customer data needs validation, transformation, and useful output before it can support personalized communication.',
        goal:
          'Demonstrate a reliable data engineering workflow with tests, CI, and an AI-assisted personalization layer.',
        features: [
          {
            title: 'Structured ETL flow',
            text: 'Data moves through extraction, transformation, and loading steps with clear separation of responsibilities.',
          },
          {
            title: 'AI personalization layer',
            text: 'Processed records can feed generated messages for more contextual communication.',
          },
          {
            title: 'Professional QA baseline',
            text: 'Automated tests and GitHub Actions make the project stronger as a portfolio engineering sample.',
          },
        ],
      },
      {
        ...sharedProjects.skyline,
        category: 'Interfaces',
        short:
          'High-contrast OLED theme for Pegasus Frontend with clean navigation, deep blacks, and a console-like media experience.',
        problem:
          'Gaming frontends can feel noisy on handheld and OLED screens when layout, contrast, and browsing rhythm are not tuned.',
        goal:
          'Design a refined, readable, controller-friendly theme that feels native to OLED devices and media libraries.',
        features: [
          {
            title: 'OLED-first visual system',
            text: 'Deep blacks, strong contrast, and restrained motion keep the interface immersive without wasting visual space.',
          },
          {
            title: 'Controller-friendly browsing',
            text: 'Navigation is structured around fast scanning and predictable movement through game collections.',
          },
          {
            title: 'QML interface implementation',
            text: 'The theme uses QML with JavaScript support to shape a custom frontend experience.',
          },
        ],
      },
      {
        ...sharedProjects.windeckos,
        category: 'Systems',
        short:
          'Windows console workflow script focused on SteamOS-like boot behavior, controller-first navigation, and anti-cheat compatibility.',
        problem:
          'PC handheld setups often need a smoother console-style startup flow without losing Windows game compatibility.',
        goal:
          'Automate a gaming-focused Windows experience that boots cleanly into a controller-first workflow.',
        features: [
          {
            title: 'Console-style startup',
            text: 'The script targets a simplified boot path for handheld and TV-like gaming sessions.',
          },
          {
            title: 'Compatibility-first approach',
            text: 'Keeps the Windows base to preserve broad game and anti-cheat support.',
          },
          {
            title: 'Lean automation',
            text: 'Batch scripting keeps the setup direct, inspectable, and easy to adapt.',
          },
        ],
      },
      {
        ...sharedProjects.cofrinho,
        category: 'Systems',
        title: 'Multi-Currency Savings Bank',
        short:
          'Java console application that simulates a multi-currency savings bank with add, remove, list, and BRL conversion flows.',
        problem:
          'Object-oriented programming concepts become clearer when they are tied to a small but complete domain model.',
        goal:
          'Practice Java fundamentals through a currency wallet with inheritance, collections, menu flow, and conversion logic.',
        features: [
          {
            title: 'Object-oriented model',
            text: 'Currency types and wallet actions are structured around Java OOP fundamentals.',
          },
          {
            title: 'Console menu workflow',
            text: 'Users can add, remove, list, and total currencies through a simple terminal interface.',
          },
          {
            title: 'BRL conversion logic',
            text: 'The app calculates totals in Brazilian Real while preserving each currency entry.',
          },
        ],
      },
    ],
  },
};


const additionalTypes = {
  treasurylegends: 'mobile',
  'etl-ia-generativa-python': 'data',
  'skyline-oled-pegasus': 'desktop',
  'windeckos-script': 'desktop',
  'cofrinho-multimoedas-java': 'desktop',
};

export function getPortfolioData(language = 'pt') {
  const local = portfolioData[language];
  const profile = copy[language];
  const projectCategories = {
    ...profile.filters,
    data: language === 'pt' ? 'Dados' : 'Data',
    desktop: 'Desktop',
  };
  const projects = catalog.map(entry => {
    const study = local.projects.find(project => project.slug === entry.slug);
    return {
      ...entry,
      ...study,
      category: projectCategories[entry.types[0]],
      short: entry[language].summary,
      detail: entry[language].detail,
      photoAlt: entry[language].alt,
      badge: !entry.repo ? profile.private : null,
      repo: entry.repo ? personal.github + '/' + entry.repo : null,
    };
  });
  for (const project of local.projects) {
    if (projects.some(entry => entry.slug === project.slug)) continue;
    projects.push({ ...project, types: [additionalTypes[project.slug]] });
  }
  return {
    ...local, projects, projectCategories,
    personal: { ...personal, ...profile },
    timeline: profile.education.map(([range, title, company]) => ({ range, title, company })),
  };
}

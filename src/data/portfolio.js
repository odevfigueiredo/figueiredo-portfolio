import { personal, projects as catalog } from './catalog.js';
import { copy } from './copy.js';

const sharedProjects = {
  fintrack: {
    slug: 'fintrack',
    title: 'FinTrack',
    tech: ['TypeScript', 'Next.js', 'React Native', 'Expo', 'Node.js', 'Prisma', 'MySQL'],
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
    tech: ['TypeScript', 'Next.js', 'React Native', 'Expo', 'Node.js', 'Express', 'Prisma', 'MySQL'],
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
};

export const techOrbit = [
  { label: 'TypeScript', color: '#51b4ff' },
  { label: 'Android', color: '#6cee95' },
  { label: 'React', color: '#61dafb' },
  { label: 'Python', color: '#ffdc57' },
  { label: 'Next.js', color: '#ffffff' },
  { label: 'Kotlin', color: '#c491ff' },
  { label: 'MySQL', color: '#7dcfff' },
  { label: 'JavaScript', color: '#ffe139' },
  { label: 'React Native', color: '#61dafb' },
  { label: 'Java', color: '#ff8266' },
  { label: 'CSS3', color: '#789eff' },
  { label: 'Node.js', color: '#77ec88' },
  { label: 'HTML5', color: '#ff663c' },
  { label: 'SQLite', color: '#76d9ff' },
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
        items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Kotlin'],
      },
      {
        title: 'Front-End',
        items: ['HTML5', 'CSS3', 'React', 'Next.js', 'Vite', 'Tailwind CSS'],
      },
      {
        title: 'Mobile',
        items: ['React Native', 'Expo', 'Android', 'NativeWind', 'react-native-svg'],
      },
      {
        title: 'Back-End & APIs',
        items: ['Node.js', 'REST APIs', 'npm'],
      },
      {
        title: 'Dados',
        items: ['MySQL', 'SQLite', 'Prisma', 'Python'],
      },
      {
        title: 'Entrega & Design',
        items: ['VS Code', 'Figma', 'Git', 'GitHub', 'Vercel', 'Linux'],
      },
    ],
    projects: [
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
        items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Kotlin'],
      },
      {
        title: 'Front-End',
        items: ['HTML5', 'CSS3', 'React', 'Next.js', 'Vite', 'Tailwind CSS'],
      },
      {
        title: 'Mobile',
        items: ['React Native', 'Expo', 'Android', 'NativeWind', 'react-native-svg'],
      },
      {
        title: 'Back-End & APIs',
        items: ['Node.js', 'REST APIs', 'npm'],
      },
      {
        title: 'Data',
        items: ['MySQL', 'SQLite', 'Prisma', 'Python'],
      },
      {
        title: 'Delivery & Design',
        items: ['VS Code', 'Figma', 'Git', 'GitHub', 'Vercel', 'Linux'],
      },
    ],
    projects: [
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
    ],
  },
};

export function getPortfolioData(language = 'pt') {
  const local = portfolioData[language];
  const profile = copy[language];
  const projectCategories = profile.filters;
  const projects = catalog.map(entry => {
    const study = local.projects.find(project => project.slug === entry.slug);
    return {
      ...entry,
      ...study,
      category: projectCategories[entry.types[0]],
      short: entry[language].summary,
      detail: entry[language].detail,
      photoAlt: entry[language].alt,
      repo: personal.github + '/' + entry.repo,
    };
  });
  return {
    ...local, projects, projectCategories,
    personal: { ...personal, ...profile },
    timeline: profile.education.map(([range, title, company]) => ({ range, title, company })),
  };
}

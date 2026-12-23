export const personal = {
  name: 'Jonatha Figueiredo',
  email: 'jon.setup.comercial@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jonathafigueiredo/',
  github: 'https://github.com/odevfigueiredo',
};

export const projects = [
  {
    slug: 'survivalserver', title: 'Survival Server', repo: 'SurvivalServer',
    types: ['infra', 'web'], tech: ['Python', 'Linux', 'Raspberry Pi', 'SQLite'],
    desktop: 'survival-desktop.png', mobile: 'survival-mobile.png', photo: 'survival',
    color: '#793039',
    pt: {
      summary: 'Biblioteca e serviços para a família na rede de casa.',
      detail: 'Queria que a família pudesse acessar mapas, arquivos e enciclopédias mesmo quando a internet caísse. Reuni a busca, as contas de acesso e o catálogo em um servidor local. Pelo painel Ruby, dá para abrir os serviços disponíveis, consultar avisos e acompanhar o estado do servidor.',
      alt: 'Um pequeno servidor doméstico conectado por cabo de rede',
    },
    en: {
      summary: 'A digital library and services for the home network.',
      detail: 'I wanted my family to have access to maps, files and encyclopedias even during internet outages. I put search, user accounts and the catalog on a local server. The Ruby dashboard lets the family open services, read notices and check the server’s status.',
      alt: 'A small home server connected via Ethernet',
    },
  },
  {
    slug: 'wikiai', title: 'WikiAI Offline', repo: 'WikiAIOffline',
    types: ['mobile', 'web'], tech: ['Kotlin', 'Android', 'ZIM'],
    desktop: 'wiki-desktop.webp', mobile: 'wiki-mobile.webp', photo: 'wiki',
    color: '#225666',
    pt: {
      summary: 'Pesquisa em enciclopédias com IA no próprio Android.',
      detail: 'O aplicativo abre acervos ZIM e processa as perguntas no celular. Quem pesquisa pode comparar a resposta com os trechos dos artigos que serviram de fonte. Também criei um painel web para consultar a biblioteca em outros aparelhos na mesma rede.',
      alt: 'Uma pessoa consulta a biblioteca em um tablet sobre uma mesa de estudos',
    },
    en: {
      summary: 'Search encyclopedias with AI running directly on Android.',
      detail: 'The app opens ZIM collections and processes questions on the phone. Readers can compare an answer with the passages it draws on. I also built a web dashboard so other devices on the same network can access the library.',
      alt: 'Someone browsing the library on a tablet at a study desk',
    },
  },
  {
    slug: 'arca', title: 'Arca Offline', repo: 'ArcaOffline',
    types: ['mobile', 'web'], tech: ['Android', 'Java', 'HTTP'],
    desktop: 'arca-desktop.png', mobile: 'arca-mobile.png', color: '#414559',
    pt: {
      summary: 'Cofre de documentos e contatos com acesso offline.',
      detail: 'Organizei os registros da família por nome e categoria para facilitar a busca de documentos no celular. O Android autoriza uma sessão no navegador para editar os dados pela rede local. Uma cópia protegida por senha permite transferir o acervo para outro aparelho.',
    },
    en: {
      summary: 'An offline vault for family documents and contacts.',
      detail: 'I organized family records by name and category to make files easier to find on a phone. The Android app authorizes a browser session for editing over the local network. A password-protected backup makes it possible to move the collection to another device.',
    },
  },
  {
    slug: 'backupguardian', title: 'Backup Guardian', repo: 'BackupGuardian',
    types: ['infra'], tech: ['Python', 'Linux', 'Windows'],
    desktop: 'backup.png', photo: 'backup', color: '#314e7b',
    pt: {
      summary: 'Verificação e restauração de backups no Windows e Linux.',
      detail: 'Ao salvar uma pasta, registro a estrutura e uma assinatura SHA-256 de cada arquivo. Antes de restaurar, o usuário pode conferir o que mudou, o que sumiu e o que apareceu na cópia. O processo funciona pelo terminal e pela interface gráfica.',
      alt: 'Um SSD externo ligado ao notebook durante um backup',
    },
    en: {
      summary: 'Verify and restore backups on Windows and Linux.',
      detail: 'When saving a folder, the tool records its structure and a SHA-256 digest for each file. Before restoring it, users can check for changed, missing and unexpected files. Both the command line and the graphical interface support this workflow.',
      alt: 'An external SSD plugged into a laptop during a backup',
    },
  },
  {
    slug: 'fintrack', title: 'FinTrack', repo: 'fintrack',
    types: ['web', 'mobile'], tech: ['TypeScript', 'Next.js', 'React Native', 'Prisma'],
    desktop: 'fintrack-desktop-dashboard.png', mobile: 'fintrack-android-dashboard.png', color: '#235966',
    pt: {
      summary: 'Receitas, despesas e metas no computador e no celular.',
      detail: 'Criei uma API compartilhada para que os dois aplicativos usem os mesmos lançamentos. O painel mostra o saldo do mês e o progresso de cada meta. Filtros por período, categoria e tipo ajudam a descobrir para onde foi o dinheiro.',
    },
    en: {
      summary: 'Track income, expenses and goals on the web and mobile.',
      detail: 'I built a shared API so both clients work with the same transactions. The dashboard shows the monthly balance and progress toward each goal. Filters by date, category and transaction type make spending easier to understand.',
    },
  },
  {
    slug: 'fitplanner', title: 'FitPlanner', repo: 'fitplanner',
    types: ['web', 'mobile'], tech: ['TypeScript', 'Next.js', 'Expo', 'Node.js'],
    desktop: 'fitplanner-desktop-dashboard.png', mobile: 'fitplanner-android-dashboard.png', color: '#275441',
    pt: {
      summary: 'Planejamento de treinos e histórico de exercícios.',
      detail: 'O planejamento começa com a escolha dos exercícios, séries, repetições e cargas. Depois do treino, os registros alimentam gráficos de evolução. Compartilhei a API, os tipos e as regras de validação entre a web e o aplicativo móvel.',
    },
    en: {
      summary: 'Plan workouts and keep an exercise log.',
      detail: 'Planning starts with exercises, sets, reps and target weights. After each session, the records feed progress charts. I shared the API, types and validation rules between the web and mobile apps.',
    },
  },
  {
    slug: 'financequest', title: 'Finance Quest', repo: 'financequest',
    types: ['mobile'], tech: ['JavaScript', 'React Native', 'Expo'],
    mobile: 'financequest.png', color: '#055344',
    pt: {
      summary: 'Educação financeira com missões e evolução de personagem.',
      detail: 'Combinei guias de investimentos com a progressão de um RPG. O jogador compara custos, risco e liquidez, registra aportes de exemplo e libera equipamentos ao concluir missões. O histórico pode ser exportado em CSV.',
    },
    en: {
      summary: 'Learn about investing through quests and character progression.',
      detail: 'I paired investing guides with RPG progression. Players compare costs, risk and liquidity, log sample contributions and unlock equipment by completing quests. They can export their history as a CSV file.',
    },
  },
  {
    slug: 'signalsos', title: 'SignalSOS', repo: 'SignalSOS',
    types: ['mobile'], tech: ['Android', 'Java', 'GPS'],
    mobile: 'signalsos.png', color: '#704127',
    pt: {
      summary: 'Sinalização manual com lanterna, tela e áudio no Android.',
      detail: 'Reuni em uma tela o controle dos sinais e a consulta de coordenadas do GPS. Os atalhos de telefone abrem o discador e deixam a chamada a cargo do usuário. O aplicativo não aciona serviços de emergência.',
    },
    en: {
      summary: 'Manual SOS signals using the Android flashlight, display and audio.',
      detail: 'I brought signal controls and GPS coordinates together in one place. Phone shortcuts open the dialer and leave the call to the user. The app does not contact emergency services.',
    },
  },
  {
    slug: 'centavento', title: 'Centavento', photo: 'centavento',
    types: ['mobile', 'desktop'], tech: [], color: '#57412f',
    pt: {
      summary: 'Finanças pessoais para celular e computador.',
      detail: 'Estou desenvolvendo o Centavento para organizar as finanças do dia a dia no celular e no computador. Por enquanto, o projeto é privado e ainda não tem versão pública para download.',
      alt: 'Caderno de orçamento, celular e recibos em uma mesa',
    },
    en: {
      summary: 'Personal finance for phones and computers.',
      detail: 'I’m building Centavento to organize day-to-day finances on phones and computers. The project is still private and there is no public download yet.',
      alt: 'A budget notebook, phone and receipts on a table',
    },
  },
];

export const archive = [
  ['ETL · Python', 'etl-ia-generativa-python'],
  ['skylineOLED', 'skylineOLED-pegasus-frontend'],
  ['WinDeckOS', 'WinDeckOS-script'],
  ['Cofrinho · Java', 'cofrinho-multimoedas-java'],
];

export const technologies = [
  ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  ['Flutter', 'Dart', 'Kotlin', 'React Native', 'Expo'],
  ['Python', 'Node.js', 'Java', 'SQLite', 'MySQL'],
  ['Linux', 'Docker', 'Raspberry Pi', 'Nginx', 'GitHub Actions'],
];

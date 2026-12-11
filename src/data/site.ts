export interface Project {
  title: string;
  description: string;
  url: string;
  tags: ('dados' | 'teologia' | 'musica' | 'eletronica')[];
}

export interface TrajectoryItem {
  role: string;
  details: string;
}

export interface TrajectoryGroup {
  category: string;
  items: TrajectoryItem[];
}

export const siteData = {
  // Identidade e Bio Principal
  name: 'David Bernardes Jr.',
  bio: 'Engenheiro de dados por ofício, estudioso de teologia por vocação e explorador de música e eletrônica por diversão.',

  // Links das Plataformas (sempre visíveis no topo)
  socials: {
    linkedin: 'https://www.linkedin.com/in/davidbernardesjr',
    github: 'https://github.com/davidbernardes',
    substack: 'https://davidbernardesjr.substack.com/',
  },

  // Mapeamento dos Filtros e Nomes das Tags
  filters: [
    { id: 'all', label: 'Todos' },
    { id: 'dados', label: 'Dados & Tech' },
    { id: 'teologia', label: 'Teologia' },
    { id: 'musica', label: 'Música' },
    { id: 'eletronica', label: 'Eletrônica' },
  ],

  tagLabels: {
    dados: 'Tech',
    teologia: 'Teologia',
    musica: 'Música',
    eletronica: 'Eletrônica',
  },

  // Lista de Projetos (pode combinar quantas tags quiser em cada item)
  projects: [
    {
      title: 'Makarios Studio',
      description: 'Plugin para Obsidian que integra textos bíblicos, léxicos originais e comentários em um ambiente estruturado de pesquisa.',
      url: 'https://github.com',
      tags: ['dados', 'teologia'],
    },
  ] as Project[],

  // Aba Trajetória & Formação
  trajectory: [
    {
      category: 'Dados, Tecnologia & Inovação',
      items: [
        {
          role: 'Data Specialist & Analytics Engineer',
          details: 'Arquitetura de plataformas de dados em nuvem (AWS, BigQuery, Azure, Databricks), orquestração com Python, SQL, DBT, Airflow e Spark.',
        },
        {
          role: 'Desenvolvimento de Ferramentas & Software',
          details: 'Criação de aplicações e extensões voltadas à organização do conhecimento e automação de fluxos de estudo.',
        },
      ],
    },
    {
      category: 'Teologia & Escrita',
      items: [
        {
          role: 'Pesquisa Bíblica & Ensino',
          details: 'Estudo sistemático e expositivo das Escrituras, hermenêutica e ministração da Palavra na comunidade local.',
        },
        {
          role: 'Produção Literária',
          details: 'Escrita de ensaios teológicos, crônicas e contos reflexivos publicados no Substack.',
        },
      ],
    },
    {
      category: 'Música, Áudio & Eletrônica',
      items: [
        {
          role: 'Produção Sonora & Instrumentação',
          details: 'Arranjos, gravação, exploração de timbres e projetos em áudio voltados à música e ao conteúdo bíblico.',
        },
        {
          role: 'Eletrônica & Bancada',
          details: 'Prototipagem de circuitos, áudio analógico/digital e investigação prática de hardware.',
        },
      ],
    },
  ] as TrajectoryGroup[],
};

export type ShipKind = 'simples' | 'resistente' | 'media' | 'dificil' | 'avancada' | 'fragmento';

export interface ShipType {
  id: ShipKind;
  name: string;
  label: string;
  score: string;
  description: string;
  accent: string;
  stat: string;
}

export const SHIPS: ShipType[] = [
  {
    id: 'simples',
    name: 'Simples',
    label: 'Alvo de aquecimento',
    score: '60 pts',
    description: 'Palavras curtas e movimento direto. Perfeita para os primeiros comandos.',
    accent: '#39e7ff',
    stat: '2–4 letras',
  },
  {
    id: 'resistente',
    name: 'Resistente',
    label: 'Casco reforçado',
    score: '120 pts',
    description: 'Aguenta mais letras. Você vai precisar de ritmo para derrubar essa nave.',
    accent: '#5b8cff',
    stat: '5–9 letras',
  },
  {
    id: 'media',
    name: 'Média',
    label: 'Módulo de fragmentação',
    score: '170 pts',
    description: 'Ao explodir, libera de 2 a 3 fragmentos com palavras curtas. Não baixe a guarda.',
    accent: '#a78bfa',
    stat: '2–3 fragmentos',
  },
  {
    id: 'dificil',
    name: 'Difícil',
    label: 'Ameaça de alto risco',
    score: '260 pts',
    description: 'Uma palavra longa que se transforma em 4 a 6 novos alvos. Controle o combo.',
    accent: '#fbbf24',
    stat: '4–6 fragmentos',
  },
  {
    id: 'avancada',
    name: 'Avançada',
    label: 'Elite da frota inimiga',
    score: '380 pts',
    description: 'Libera 3 a 5 fragmentos com palavras longas. O verdadeiro teste de precisão.',
    accent: '#fb7185',
    stat: '3–5 fragmentos',
  },
  {
    id: 'fragmento',
    name: 'Fragmentos',
    label: 'Estilhaços de combate',
    score: '35–70 pts',
    description: 'Naves velozes e pequenas. Destrua todas antes que alcancem sua posição.',
    accent: '#4ade80',
    stat: 'Rápidos',
  },
];

export interface PhaseInfo {
  n: number;
  name: string;
  tagline: string;
  kills: number;
  killsLabel: string;
  words: string;
  enemies: string;
  speed: string;
  ships: string;
  accent: string;
  description: string;
}

export const PHASES: PhaseInfo[] = [
  {
    n: 1,
    name: 'Iniciante',
    tagline: 'Primeiros comandos',
    kills: 8,
    killsLabel: '8 abates',
    words: '2–4 letras',
    enemies: 'até 2',
    speed: 'Lenta',
    ships: 'Simples',
    accent: '#39e7ff',
    description: 'Palavras curtas, naves lentas e tempo de sobra para se familiarizar com o teclado.',
  },
  {
    n: 2,
    name: 'Básico',
    tagline: 'Ritmo de cruzeiro',
    kills: 12,
    killsLabel: '12 abates',
    words: '3–7 letras',
    enemies: 'até 3',
    speed: 'Moderada',
    ships: 'Resistentes',
    accent: '#5b8cff',
    description: 'As palavras crescem e as primeiras naves resistentes entram na formação inimiga.',
  },
  {
    n: 3,
    name: 'Intermediário',
    tagline: 'Zona de asteroides',
    kills: 16,
    killsLabel: '16 abates',
    words: '4–8 letras',
    enemies: 'até 3',
    speed: 'Rápida',
    ships: 'Médias',
    accent: '#a78bfa',
    description: 'Naves médias se dividem em fragmentos e os acentos começam a testar sua precisão.',
  },
  {
    n: 4,
    name: 'Avançado',
    tagline: 'Campo de batalha',
    kills: 20,
    killsLabel: '20 abates',
    words: '4–9 letras',
    enemies: 'até 4',
    speed: 'Intensa',
    ships: 'Difíceis',
    accent: '#fbbf24',
    description: 'Mais inimigos ao mesmo tempo, naves difíceis e uma pressão de tempo bem maior.',
  },
  {
    n: 5,
    name: 'Especialista',
    tagline: 'Velocidade de dobra',
    kills: 24,
    killsLabel: '24+ abates',
    words: '5–11 letras',
    enemies: 'até 6',
    speed: 'Máxima',
    ships: 'Avançadas',
    accent: '#fb7185',
    description: 'Ondas densas, palavras longas e dificuldade contínua. Só os melhores pilotos chegam aqui.',
  },
];

export interface RankingEntry {
  player: string;
  initials: string;
  score: number;
  phase: number;
  accuracy: number;
  date: string;
  accent: string;
}

export const RANKING: RankingEntry[] = [
  {
    player: 'capita_nova',
    initials: 'CN',
    score: 184320,
    phase: 9,
    accuracy: 98.4,
    date: '28/11/2026',
    accent: '#39e7ff',
  },
  {
    player: 'piloto_alfa',
    initials: 'PA',
    score: 152780,
    phase: 8,
    accuracy: 97.2,
    date: '21/11/2026',
    accent: '#5b8cff',
  },
  {
    player: 'comandante_luna',
    initials: 'CL',
    score: 141500,
    phase: 8,
    accuracy: 96.8,
    date: '15/11/2026',
    accent: '#a78bfa',
  },
  {
    player: 'astro_max',
    initials: 'AM',
    score: 128940,
    phase: 7,
    accuracy: 95.1,
    date: '09/11/2026',
    accent: '#4ade80',
  },
  {
    player: 'cadete_orion',
    initials: 'CO',
    score: 96310,
    phase: 6,
    accuracy: 93.7,
    date: '02/11/2026',
    accent: '#fbbf24',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'O Space Typing é gratuito?',
    answer:
      'Sim. O jogo é gratuito, completo e não exige cadastro online. Você pode criar uma conta local para salvar progresso, recordes e histórico de partidas.',
  },
  {
    question: 'Preciso de internet para jogar?',
    answer:
      'Não. O jogo foi feito para funcionar 100% offline, sem APIs externas, sem servidores e sem envio de dados. Tudo o que você precisa está no executável.',
  },
  {
    question: 'Onde ficam meus dados e recordes?',
    answer:
      'Tudo fica no seu computador, em um banco SQLite local. Na tela Registros e armazenamento você pode escolher a pasta, migrar os dados com segurança e exportar o histórico para JSON.',
  },
  {
    question: 'Funciona em quais versões do Windows?',
    answer:
      'O executável foi pensado para Windows 10 e 11. Não é necessário instalar o jogo: basta baixar o .exe e executar. Python só é necessário se você quiser rodar direto pelo código-fonte.',
  },
  {
    question: 'O jogo serve para crianças e escolas?',
    answer:
      'Sim. A progressão começa com palavras curtas e naves lentas, aumentando o desafio aos poucos. A interface é limpa, sem anúncios, sem compras e sem coleta de dados.',
  },
  {
    question: 'Como a pontuação e o desempenho são calculados?',
    answer:
      'Você ganha pontos por nave destruída, bônus por velocidade e sequências corretas. Ao final, o jogo mostra pontuação, fase, inimigos destruídos, erros, precisão e palavras por minuto (PPM).',
  },
];

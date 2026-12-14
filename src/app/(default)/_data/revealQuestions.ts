export type QuestionCard = {
  question: string;
  description: string;
  /** Decorative grid pattern color intensity (1–5). */
  accent: number;
  /**
   * The map view that answers the question. Left out until one does: a card
   * links only to a view showing what its question asks.
   */
  href?: string;
};

/** The 65+ as a share of every resident, by district. */
export const ELDERLY_DISTRIBUTION_HREF =
  '/mapas?indicador=taxa-cumulativa&idade=todos';

/** The questions the homepage says IMAGEM:SP answers, in reading order. */
export const REVEAL_QUESTIONS: QuestionCard[] = [
  {
    question: 'Onde vivem as pessoas idosas?',
    description:
      'Veja a distribuição da população idosa por território e faixas etárias.',
    accent: 1,
    href: ELDERLY_DISTRIBUTION_HREF,
  },
  {
    question:
      'Onde serviços e infraestrutura respondem mais ou menos às diversas necessidades da população idosa?',
    description:
      'Relacione população, cuidado prestado, condições de mobilidade e infraestrutura urbana.',
    accent: 2,
  },
  {
    question:
      'Como condições de mobilidade, de moradia e de saúde se associam no território?',
    description:
      'Entenda relações entre saúde, moradia, transporte, segurança e participação social.',
    accent: 3,
  },
  {
    question:
      'Em quais regiões se evidencia maior necessidade de atenção e acompanhamento?',
    description:
      'Use evidências territoriais para orientar planejamento e monitoramento de estudos e ações.',
    accent: 4,
  },
];

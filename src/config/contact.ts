/** The team's one public inbox. */
export const CONTACT_EMAIL = 'contato-imagemsp@usp.br';

/**
 * The subject tags the team triages incoming mail by, as `/contato` lists
 * them. Every mail link on the site opens with one of these.
 */
export const SUBJECT_PREFIXES = [
  {
    id: 'dados',
    tag: '[DADOS]',
    description:
      'dúvidas sobre fontes, indicadores, metodologia, atualização ou correções',
  },
  {
    id: 'parceria',
    tag: '[PARCERIA]',
    description: 'propostas de colaboração institucional, acadêmica ou técnica',
  },
  {
    id: 'imprensa',
    tag: '[IMPRENSA]',
    description:
      'entrevistas, informações públicas ou solicitações de comunicação',
  },
  {
    id: 'acessibilidade',
    tag: '[ACESSIBILIDADE]',
    description: 'barreiras de acesso, leitura, navegação ou uso do site',
  },
  {
    id: 'oportunidades',
    tag: '[OPORTUNIDADES]',
    description: 'dúvidas sobre vagas, bolsas ou formas de colaboração',
  },
  {
    id: 'geral',
    tag: '[GERAL]',
    description: 'outros assuntos relacionados ao projeto',
  },
] as const;

export type SubjectPrefixId = (typeof SUBJECT_PREFIXES)[number]['id'];

/**
 * A `mailto:` link whose subject opens with one of {@link SUBJECT_PREFIXES}.
 *
 * @param prefix - The subject's tag.
 * @param detail - Text after the tag, if any.
 * @param to - The inbox; the team's by default.
 * @returns The link.
 *
 * @example
 * mailtoHref({ prefix: 'parceria' });
 * // 'mailto:contato-imagemsp@usp.br?subject=%5BPARCERIA%5D'
 */
export const mailtoHref = ({
  prefix,
  detail,
  to = CONTACT_EMAIL,
}: {
  prefix: SubjectPrefixId;
  detail?: string;
  to?: string;
}): string => {
  const { tag } = SUBJECT_PREFIXES.find((entry) => {
    return entry.id === prefix;
  })!;
  const subject = detail ? `${tag} ${detail}` : tag;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}`;
};

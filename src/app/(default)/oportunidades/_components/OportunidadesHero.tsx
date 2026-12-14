import { Box, Flex, Grid, Link, Stack, Text } from '@chakra-ui/react';

import Container from '../../../../components/ui/Container';
import CtaLink from '../../../../components/ui/CtaLink';
import { CONTACT_EMAIL, mailtoHref } from '../../../../config/contact';
import { OPPORTUNITIES } from '../_data/opportunities';

const AREA_CHIPS = [
  'Pesquisa',
  'Tecnologia pública',
  'Dados e mapas',
  'Envelhecimento e território',
  'Acessibilidade',
] as const;

/**
 * Where to write before a vacancy opens, and the invitation to propose a
 * research partnership — both straight to the team's inbox.
 */
const ContactNotes = () => {
  return (
    <Stack gap={3} pt={4} borderTop="1px solid" borderColor="border.subtle">
      <Text textStyle="caption" color="text.muted">
        Novas vagas e bolsas são publicadas nesta página quando disponíveis.
        Para interesse antecipado, escreva para{' '}
        <Link
          href={mailtoHref({ prefix: 'oportunidades' })}
          color="link.default"
          textDecoration="underline"
          _hover={{ color: 'link.hover' }}
        >
          {CONTACT_EMAIL}
        </Link>
        .
      </Text>
      <Text textStyle="caption" color="text.muted">
        Tem interesse em parcerias para pesquisas e projetos futuros?{' '}
        <Link
          href={mailtoHref({ prefix: 'parceria' })}
          color="link.default"
          textDecoration="underline"
          _hover={{ color: 'link.hover' }}
        >
          Proponha uma parceria
        </Link>
        .
      </Text>
    </Stack>
  );
};

/**
 * Opportunities page hero — establishes page purpose and current status above the fold.
 *
 * Two-column layout: editorial pitch left, live status panel right.
 * The primary CTA adapts automatically: links to open opportunities when they exist,
 * or to the future-interest form when none are active.
 *
 * @example
 * <OportunidadesHero />
 */
const OportunidadesHero = () => {
  const hasActive = OPPORTUNITIES.some((o) => {
    return (
      o.status === 'open' || o.status === 'upcoming' || o.status === 'rolling'
    );
  });

  return (
    <Box
      as="section"
      aria-labelledby="oportunidades-hero-heading"
      mt="-4.5rem"
      pt="clamp(7rem, calc(5rem + 4vw), 10rem)"
      pb="clamp(4rem, calc(3rem + 3vw), 7rem)"
      borderBottom="1px solid"
      borderColor="border.subtle"
    >
      <Container>
        <Grid
          templateColumns={{ base: '1fr', lg: '1fr 1fr' }}
          gap={{ base: 14, lg: 20 }}
          alignItems="center"
        >
          {/* Editorial text */}
          <Stack gap={8}>
            <Stack gap={3}>
              <Text textStyle="eyebrow" color="eyebrown.fg">
                Vagas e oportunidades
              </Text>
              <Text
                as="h1"
                id="oportunidades-hero-heading"
                textStyle="h1"
                color="text.primary"
              >
                Junte-se à equipe do IMAGEM:SP.
              </Text>
            </Stack>

            <Text textStyle="lead" color="text.secondary" maxW="46ch">
              Participe de um atlas digital público que conecta envelhecimento,
              território, dados, políticas públicas, acessibilidade e tecnologia
              em São Paulo.
            </Text>

            <Flex
              direction={{ base: 'column', sm: 'row' }}
              gap={3}
              align={{ base: 'flex-start', sm: 'center' }}
            >
              {hasActive ? (
                <CtaLink href="#oportunidades-atuais">
                  Ver oportunidades abertas
                </CtaLink>
              ) : (
                <CtaLink
                  href={mailtoHref({
                    prefix: 'oportunidades',
                    detail: 'Interesse',
                  })}
                >
                  Enviar email de interesse
                </CtaLink>
              )}
              <CtaLink href="/sobre" variant="outline">
                Sobre o projeto
              </CtaLink>
            </Flex>
          </Stack>

          {/* Status panel */}
          <Box
            bg="surface.raised"
            border="1px solid"
            borderColor="border.subtle"
            borderRadius="card"
            p={{ base: 6, md: 8 }}
            boxShadow="raised"
          >
            <Stack gap={6}>
              <Stack gap={2}>
                <Text textStyle="eyebrow" color="eyebrown.fg">
                  Status atual
                </Text>
                <Flex align="center" gap={2}>
                  <Box
                    w="10px"
                    h="10px"
                    borderRadius="full"
                    bg={hasActive ? 'brand.fg' : 'text.muted'}
                    flexShrink={0}
                    aria-hidden="true"
                  />
                  <Text
                    textStyle="body"
                    fontWeight="medium"
                    color="text.primary"
                  >
                    {hasActive
                      ? 'Há oportunidades abertas'
                      : 'Nenhuma oportunidade aberta'}
                  </Text>
                </Flex>
              </Stack>

              <Stack gap={2}>
                <Text textStyle="eyebrow" color="eyebrown.fg">
                  Áreas do projeto
                </Text>
                <Flex gap={2} flexWrap="wrap">
                  {AREA_CHIPS.map((chip) => {
                    return (
                      <Box
                        key={chip}
                        px={3}
                        py={1}
                        borderRadius="pill"
                        border="1px solid"
                        borderColor="border.subtle"
                      >
                        <Text textStyle="caption" color="text.secondary">
                          {chip}
                        </Text>
                      </Box>
                    );
                  })}
                </Flex>
              </Stack>

              <ContactNotes />
            </Stack>
          </Box>
        </Grid>
      </Container>
    </Box>
  );
};

export default OportunidadesHero;

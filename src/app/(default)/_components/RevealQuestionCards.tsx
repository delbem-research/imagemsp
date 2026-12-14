import { Box, Grid, LinkBox, LinkOverlay, Stack, Text } from '@chakra-ui/react';
import NextLink from 'next/link';

import SectionLayout from '../../../components/ui/SectionLayout';
import { REVEAL_QUESTIONS } from '../_data/revealQuestions';

/** Miniature cartographic micro-visual differentiating each card. */
const CartographicMicro = ({ accent }: { accent: number }) => {
  const cols = accent + 2;
  const opacities = Array.from({ length: cols * 3 }, (_, i) => {
    return Math.round((((i * accent + 17) % 100) / 100) * 85 + 15) / 100;
  });

  return (
    <Grid
      templateColumns={`repeat(${cols}, 1fr)`}
      gap={1}
      w="48px"
      h="36px"
      overflow="hidden"
      borderRadius="sm"
      flexShrink={0}
      aria-hidden="true"
    >
      {opacities.map((op, i) => {
        return <Box key={i} bg="brand.fg" opacity={op} borderRadius="2px" />;
      })}
    </Grid>
  );
};

/**
 * "What IMAGEM:SP reveals" — four question cards that turn product value into
 * concrete territorial questions.
 *
 * A card whose question the map already answers links to that view; the
 * others stay informational and look it.
 *
 * @example
 * <RevealQuestionCards />
 */
const RevealQuestionCards = () => {
  return (
    <SectionLayout
      headingId="reveal-heading"
      eyebrow="O que o IMAGEM:SP revela"
      heading="Perguntas sobre territórios & respostas em dados."
      gap={10}
    >
      <Grid
        templateColumns={{
          base: '1fr',
          sm: 'repeat(2, 1fr)',
          lg: 'repeat(4, 1fr)',
        }}
        gap={4}
      >
        {REVEAL_QUESTIONS.map((card) => {
          return (
            <LinkBox
              key={card.question}
              display="flex"
              flexDirection="column"
              justifyContent="space-between"
              gap={4}
              p={6}
              borderRadius="card"
              border="1px solid"
              borderColor="border.default"
              bg="surface.raised"
              shadow="raised"
              transition="border-color 0.2s, box-shadow 0.2s"
              _hover={
                card.href
                  ? { borderColor: 'border.strong', shadow: 'card' }
                  : undefined
              }
              _focusWithin={
                card.href
                  ? { outline: '2px solid', outlineColor: 'brand.fg' }
                  : undefined
              }
            >
              <Stack gap={3}>
                <Text
                  as="h3"
                  textStyle="h4"
                  color="text.primary"
                  fontWeight="600"
                >
                  {card.href ? (
                    <LinkOverlay asChild _focusVisible={{ outline: 'none' }}>
                      <NextLink href={card.href}>{card.question}</NextLink>
                    </LinkOverlay>
                  ) : (
                    card.question
                  )}
                </Text>
                <Text textStyle="body-sm" color="text.secondary">
                  {card.description}
                </Text>
              </Stack>
              <CartographicMicro accent={card.accent} />
            </LinkBox>
          );
        })}
      </Grid>
    </SectionLayout>
  );
};

export default RevealQuestionCards;

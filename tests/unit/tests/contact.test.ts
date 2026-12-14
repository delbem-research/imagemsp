/**
 * @jest-environment node
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

import { CONTACT_EMAIL, mailtoHref, SUBJECT_PREFIXES } from '@/config/contact';

const SRC = join(__dirname, '../../../src');

const sourceFiles = (dir: string): string[] => {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.tsx?$/.test(name) ? [path] : [];
  });
};

const subjectOf = (href: string) => {
  return new URL(href).searchParams.get('subject');
};

describe('mailtoHref', () => {
  test('addresses the team with the prefix alone', () => {
    const href = mailtoHref({ prefix: 'parceria' });

    expect(href.startsWith(`mailto:${CONTACT_EMAIL}?`)).toBe(true);
    expect(subjectOf(href)).toBe('[PARCERIA]');
  });

  test('follows the prefix with the detail, encoded', () => {
    expect(
      subjectOf(
        mailtoHref({ prefix: 'oportunidades', detail: 'Bolsa & estágio' })
      )
    ).toBe('[OPORTUNIDADES] Bolsa & estágio');
  });

  test('can address another inbox', () => {
    expect(
      mailtoHref({ prefix: 'oportunidades', to: 'edital@usp.br' })
    ).toMatch(/^mailto:edital@usp\.br\?/);
  });

  test('every prefix is one of the tags /contato lists', () => {
    for (const prefix of SUBJECT_PREFIXES) {
      expect(subjectOf(mailtoHref({ prefix: prefix.id }))).toBe(prefix.tag);
    }
  });
});

// One address, one set of subjects: every mail link goes through `mailtoHref`.
test('no source file but the contact config spells the email or a mailto', () => {
  const offenders = sourceFiles(SRC)
    .filter((path) => {
      return !path.endsWith(join('config', 'contact.ts'));
    })
    .filter((path) => {
      const text = readFileSync(path, 'utf8');
      return text.includes('mailto:') || text.includes(CONTACT_EMAIL);
    })
    .map((path) => {
      return relative(SRC, path);
    });

  expect(offenders).toEqual([]);
});

import { describe, expect, it } from 'vitest';
import { linkMentionPattern } from './linkMention';

const mentions = (text: string, title: string) => new RegExp(linkMentionPattern(title), 'i').test(text);

describe('linkMentionPattern', () => {
  it.each([
    ['Nach [[sturmwacht#Hafen|zum Hafen]]', 'Sturmwacht'],
    ['Nach [[ Sturmwacht ]]', ' Sturmwacht '],
    ['Im [[ÖDEN Höhlengang]]', 'Öden höhlengang'],
    ['Zu [[Burg (alt) 50%_*]]', 'Burg (alt) 50%_*'],
    [JSON.stringify([{ key: 'Ort', value: String.raw`[[Haus "Zum \ Eber"]]` }]), String.raw`Haus "Zum \ Eber"`],
  ])('findet den Link in %j', (text, title) => {
    expect(mentions(text, title)).toBe(true);
  });

  it.each([
    ['Sturmwacht liegt fern von [[Hafen]]', 'Sturmwacht'],
    ['[[Hafen]] und [Sturmwacht]', 'Sturmwacht'],
  ])('übergeht den bloßen Namen in %j', (text, title) => {
    expect(mentions(text, title)).toBe(false);
  });
});

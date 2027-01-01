import type { CopyDict, Lang } from './types.ts';

export const LANG_STORAGE_KEY = 'dahdor-lang';

export const COPY: Record<Lang, CopyDict> = {
  en: {
    title: 'dahdor — links',
    description: 'dahdor — streams, clips, and community from Caracas, Venezuela.',
    langLabel: 'Cambiar a español',
    sectionChannels: 'Channels',
    sectionCommunity: 'Community',
    descDiscord: 'Personal server',
    descRlve: 'Community Discord',
  },
  es: {
    title: 'dahdor — enlaces',
    description: 'dahdor — streams, clips y comunidad desde Caracas, Venezuela.',
    langLabel: 'Switch to English',
    sectionChannels: 'Canales',
    sectionCommunity: 'Comunidad',
    descDiscord: 'Servidor personal',
    descRlve: 'Discord de la comunidad',
  },
};

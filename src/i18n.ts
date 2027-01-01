import type { CopyDict, Lang } from './types.ts';

export const LANG_STORAGE_KEY = 'dahdor-lang';

export const COPY: Record<Lang, CopyDict> = {
  en: {
    title: 'dahdor — links',
    description: 'dahdor — streams, clips, and community from Caracas, Venezuela.',
    langLabel: 'Cambiar a español',
    subtitle: 'Caracas, VE · streams, clips & community',
    sectionChannels: 'Channels',
    sectionCommunity: 'Community',
    descDiscord: 'Personal server',
    descRlve: 'Community Discord',
    descSmp: 'Minecraft server',
  },
  es: {
    title: 'dahdor — enlaces',
    description: 'dahdor — streams, clips y comunidad desde Caracas, Venezuela.',
    langLabel: 'Switch to English',
    subtitle: 'Caracas, VE · streams, clips y comunidad',
    sectionChannels: 'Canales',
    sectionCommunity: 'Comunidad',
    descDiscord: 'Servidor personal',
    descRlve: 'Discord de la comunidad',
    descSmp: 'Servidor de Minecraft',
  },
};

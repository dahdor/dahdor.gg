import type { LinkSection, SiteConfig } from './types.ts';

export const SITE_CONFIG: SiteConfig = {
  domain: 'dahdor.gg',
  canonicalUrl: 'https://dahdor.gg/',
  brandName: 'dahdor',
  email: 'hi@dahdor.gg',
  devUrl: 'https://dahdor.dev',
  devLabel: 'dahdor.dev',
  mcUrl: 'https://mc.dahdor.gg',
  mcNavLabel: 'mc',
};

export const SECTIONS: readonly LinkSection[] = [
  {
    id: 'channels',
    titleKey: 'sectionChannels',
    items: [
      {
        id: 'youtube',
        label: 'YouTube',
        handle: '@dahdor',
        href: 'https://www.youtube.com/@dahdor',
        icon: 'youtube',
      },
      {
        id: 'twitch',
        label: 'Twitch',
        handle: 'twitch.tv/dahdor',
        href: 'https://www.twitch.tv/dahdor',
        icon: 'twitch',
      },
      {
        id: 'tiktok',
        label: 'TikTok',
        handle: '@dahdor',
        href: 'https://www.tiktok.com/@dahdor',
        icon: 'tiktok',
      },
      {
        id: 'x',
        label: 'X',
        handle: '@dahdxr',
        href: 'https://x.com/dahdxr',
        icon: 'x',
      },
      {
        id: 'instagram',
        label: 'Instagram',
        handle: '@dahdxr',
        href: 'https://www.instagram.com/dahdxr/',
        icon: 'instagram',
      },
    ],
  },
  {
    id: 'community',
    titleKey: 'sectionCommunity',
    items: [
      {
        id: 'discord',
        label: 'Discord',
        handle: 'dahdor.gg/discord',
        href: 'https://dahdor.gg/discord',
        icon: 'discord',
        noteKey: 'descDiscord',
      },
      {
        id: 'rlve',
        label: 'Rocket League Venezuela',
        handle: 'discord.gg',
        href: 'https://discord.gg/HuJZWET6HU',
        icon: 'rlve',
        noteKey: 'descRlve',
      },
      {
        id: 'smp',
        label: 'dahdor SMP',
        handle: 'mc.dahdor.gg',
        href: 'https://mc.dahdor.gg',
        icon: 'minecraft',
        noteKey: 'descSmp',
      },
    ],
  },
];

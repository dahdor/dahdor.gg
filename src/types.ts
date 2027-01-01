export type Lang = 'en' | 'es';

export type IconKey =
  'youtube' | 'twitch' | 'tiktok' | 'x' | 'instagram' | 'discord' | 'rlve' | 'minecraft';

export type CopyKey =
  | 'title'
  | 'description'
  | 'langLabel'
  | 'subtitle'
  | 'sectionChannels'
  | 'sectionCommunity'
  | 'descDiscord'
  | 'descRlve'
  | 'descSmp';

export type CopyDict = Record<CopyKey, string>;

export interface LinkItem {
  readonly id: string;
  readonly label: string;
  readonly handle: string;
  readonly href: string;
  readonly icon: IconKey;
  readonly noteKey?: CopyKey;
}

export interface LinkSection {
  readonly id: string;
  readonly titleKey: CopyKey;
  readonly items: readonly LinkItem[];
}

export interface SiteConfig {
  readonly domain: string;
  readonly canonicalUrl: string;
  readonly brandName: string;
  readonly email: string;
  readonly devUrl: string;
  readonly devLabel: string;
  readonly mcUrl: string;
  readonly mcNavLabel: string;
}

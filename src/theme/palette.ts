export type Palette = {
  bg: string;
  bgAlt: string;
  card: string;
  ink: string;
  inkSoft: string;
  line: string;
  primary: string;
  primaryDeep: string;
  accent: string;
  accentDeep: string;
  lilac: string;
};

export const PALETTES: Record<string, Palette> = {
  sage: {
    bg: '#F4EFE6',
    bgAlt: '#EDE8DF',
    card: '#FFFBF3',
    ink: '#2A2E2A',
    inkSoft: '#6B6F65',
    line: '#E2DDD4',
    primary: '#7BA896',
    primaryDeep: '#3F6B5A',
    accent: '#F4C4A0',
    accentDeep: '#C47A4A',
    lilac: '#C9B8D9',
  },
  lavender: {
    bg: '#F3EEF4',
    bgAlt: '#ECE7EE',
    card: '#FDF9FE',
    ink: '#2A2630',
    inkSoft: '#6B6570',
    line: '#E1DBE6',
    primary: '#A48BC2',
    primaryDeep: '#6B4D8A',
    accent: '#F6B8B8',
    accentDeep: '#C4596A',
    lilac: '#C9B8D9',
  },
};

export type ThemeId = keyof typeof PALETTES;

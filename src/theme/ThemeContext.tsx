import React, { createContext, useContext, useState } from 'react';
import { PALETTES, Palette, ThemeId } from './palette';

type ThemeCtx = {
  themeId: ThemeId;
  palette: Palette;
  setTheme: (id: ThemeId) => void;
};

const ThemeContext = createContext<ThemeCtx>({
  themeId: 'sage',
  palette: PALETTES.sage,
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>('sage');
  return (
    <ThemeContext.Provider
      value={{ themeId, palette: PALETTES[themeId], setTheme: setThemeId }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const usePalette = () => useContext(ThemeContext);

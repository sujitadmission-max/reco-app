import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { usePalette } from '../theme/ThemeContext';

export function RecoNote({ children }: { children: React.ReactNode }) {
  const { palette: p } = usePalette();
  return (
    <View style={[styles.wrap, { background: p.primary + '22', borderColor: p.primary + '55' } as any]}>
      <View style={[styles.bar, { backgroundColor: p.primaryDeep }]} />
      <Text style={[styles.text, { color: p.primaryDeep }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    gap: 10,
    backgroundColor: 'rgba(123,168,150,0.13)',
    borderColor: 'rgba(123,168,150,0.35)',
  },
  bar: {
    width: 3,
    borderRadius: 2,
    flexShrink: 0,
  },
  text: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: -0.1,
    fontStyle: 'italic',
  },
});

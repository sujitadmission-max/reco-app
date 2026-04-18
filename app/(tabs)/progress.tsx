import { View, Text, StyleSheet } from 'react-native';
import { usePalette } from '../../src/theme/ThemeContext';

export default function ProgressScreen() {
  const { palette: p } = usePalette();
  return (
    <View style={[styles.root, { backgroundColor: p.bg }]}>
      <Text style={[styles.label, { color: p.inkSoft }]}>Progress — coming soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 16 },
});

import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { BottomTabs } from '../../src/components/BottomTabs';
import TodayScreen from './index';
import WeekScreen from './week';
import ProgressScreen from './progress';
import { usePalette } from '../../src/theme/ThemeContext';

type TabId = 'today' | 'week' | 'progress';

export default function TabLayout() {
  const [active, setActive] = useState<TabId>('today');
  const { palette: p } = usePalette();

  return (
    <View style={[styles.root, { backgroundColor: p.bg }]}>
      <View style={styles.screen}>
        {active === 'today' && <TodayScreen />}
        {active === 'week' && <WeekScreen />}
        {active === 'progress' && <ProgressScreen />}
      </View>
      <BottomTabs active={active} onPress={setActive} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  screen: { flex: 1 },
});

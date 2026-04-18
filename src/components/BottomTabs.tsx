import { View, Text, Pressable, StyleSheet } from 'react-native';
import { usePalette } from '../theme/ThemeContext';
import Svg, { Circle, Rect, Path } from 'react-native-svg';

type TabId = 'today' | 'week' | 'progress';

function TodayIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="3.5" fill={color} />
      <Circle cx="12" cy="12" r="8" stroke={color} strokeWidth="1.6" />
    </Svg>
  );
}

function WeekIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="5" width="18" height="16" rx="3" stroke={color} strokeWidth="1.6" />
      <Path d="M3 10h18" stroke={color} strokeWidth="1.6" />
      <Path d="M8 3v4M16 3v4" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </Svg>
  );
}

function ProgressIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3 C 10 7, 7 9, 7 13 C 7 17, 10 20, 12 20 C 14 20, 17 17, 17 13 C 17 10, 14 8, 12 3 Z"
        stroke={color}
        strokeWidth="1.6"
        fill="none"
      />
    </Svg>
  );
}

type Props = {
  active: TabId;
  onPress: (tab: TabId) => void;
};

export function BottomTabs({ active, onPress }: Props) {
  const { palette: p } = usePalette();

  const tabs: { id: TabId; label: string; Icon: typeof TodayIcon }[] = [
    { id: 'today', label: 'Today', Icon: TodayIcon },
    { id: 'week', label: 'Week', Icon: WeekIcon },
    { id: 'progress', label: 'Progress', Icon: ProgressIcon },
  ];

  return (
    <View style={[styles.wrap, { backgroundColor: p.bg }]}>
      <View style={[styles.pill, { backgroundColor: p.card, borderColor: p.line }]}>
        {tabs.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <Pressable
              key={id}
              onPress={() => onPress(id)}
              style={[styles.tab, isActive && { backgroundColor: p.primaryDeep }]}
            >
              <Icon color={isActive ? '#fff' : p.inkSoft} />
              <Text style={[styles.label, { color: isActive ? '#fff' : p.inkSoft }]}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 20,
    paddingBottom: 36,
    paddingTop: 12,
  },
  pill: {
    flexDirection: 'row',
    borderRadius: 999,
    borderWidth: 1,
    padding: 6,
    gap: 4,
  },
  tab: {
    flex: 1,
    height: 50,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: -0.1,
  },
});

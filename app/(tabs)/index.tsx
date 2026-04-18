import { useState, useRef, useEffect } from 'react';
import {
  ScrollView, StyleSheet, Text, View,
  Animated, PanResponder, Easing,
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { usePalette } from '../../src/theme/ThemeContext';
import { TODAY_TASKS, WEEK } from '../../src/data/mockData';
import { Task } from '../../src/data/types';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// ─── Progress Ring ────────────────────────────────────────────
function ProgressRing({ done, total }: { done: number; total: number }) {
  const { palette: p } = usePalette();
  const r = 64;
  const stroke = 8;
  const circumference = 2 * Math.PI * r;
  const size = (r + stroke) * 2;

  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: total > 0 ? done / total : 0,
      duration: 700,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [done, total]);

  const strokeDashoffset = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
  });

  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <View style={styles.ringWrap}>
      <Svg width={size} height={size}>
        <Circle cx={size / 2} cy={size / 2} r={r}
          stroke={p.line} strokeWidth={stroke} fill="none" />
        <AnimatedCircle
          cx={size / 2} cy={size / 2} r={r}
          stroke={p.primaryDeep} strokeWidth={stroke} fill="none"
          strokeDasharray={`${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={styles.ringCenter}>
        <Text style={[styles.ringPct, { color: p.primaryDeep }]}>{pct}%</Text>
        <Text style={[styles.ringSubLabel, { color: p.inkSoft }]}>{done} of {total} done</Text>
      </View>
    </View>
  );
}

// ─── Swipe Task Card ──────────────────────────────────────────
function SwipeTaskCard({ task, onComplete }: { task: Task; onComplete: () => void }) {
  const { palette: p } = usePalette();
  const THRESHOLD = 80;
  const translateX = useRef(new Animated.Value(0)).current;
  const revealOpacity = useRef(new Animated.Value(0)).current;
  const isDoneRef = useRef(task.done);
  isDoneRef.current = task.done;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !isDoneRef.current,
      onMoveShouldSetPanResponder: (_, gs) =>
        !isDoneRef.current && gs.dx > 6 && Math.abs(gs.dx) > Math.abs(gs.dy),
      onPanResponderGrant: () => {
        translateX.setOffset((translateX as any)._value);
        translateX.setValue(0);
      },
      onPanResponderMove: (_, gs) => {
        const x = Math.max(0, gs.dx);
        translateX.setValue(x);
        revealOpacity.setValue(Math.min(1, x / THRESHOLD));
      },
      onPanResponderRelease: (_, gs) => {
        translateX.flattenOffset();
        if (gs.dx >= THRESHOLD) {
          Animated.timing(translateX, {
            toValue: 420,
            duration: 180,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }).start(() => {
            onComplete();
            translateX.setValue(0);
            revealOpacity.setValue(0);
          });
        } else {
          Animated.parallel([
            Animated.spring(translateX, {
              toValue: 0,
              useNativeDriver: true,
              damping: 20,
              stiffness: 250,
            }),
            Animated.timing(revealOpacity, {
              toValue: 0,
              duration: 150,
              useNativeDriver: true,
            }),
          ]).start();
        }
      },
    })
  ).current;

  const labelOpacity = revealOpacity.interpolate({
    inputRange: [0.7, 1],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.swipeWrap}>
      {/* Green reveal */}
      <Animated.View style={[
        styles.revealBg,
        { backgroundColor: p.primary, opacity: revealOpacity }
      ]}>
        <Animated.Text style={[styles.revealText, { opacity: labelOpacity }]}>
          Done ✓
        </Animated.Text>
      </Animated.View>

      {/* Card */}
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: task.done ? p.bgAlt : p.card,
            opacity: task.done ? 0.45 : 1,
            transform: [{ translateX }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        <View style={[styles.badge, { backgroundColor: task.color }]}>
          <Text style={styles.badgeText}>{task.course}</Text>
        </View>

        <Text style={[styles.taskTitle, { color: p.ink }, task.done && styles.strikethrough]}>
          {task.title}
        </Text>

        <Text style={[styles.taskMeta, { color: p.inkSoft }]}>
          {task.minutes} min
        </Text>

        {!task.done && (
          <Text style={[styles.taskNote, { color: p.primaryDeep }]}>
            "{task.note}"
          </Text>
        )}
      </Animated.View>
    </View>
  );
}

// ─── Today Screen ─────────────────────────────────────────────
export default function TodayScreen() {
  const { palette: p } = usePalette();
  const [tasks, setTasks] = useState(TODAY_TASKS);

  const todayData = WEEK.find(d => d.today);
  const doneCount = tasks.filter(t => t.done).length;

  const toggle = (id: string) =>
    setTasks(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t));

  const dateLabel = todayData
    ? `${todayData.day.toUpperCase()} · APR ${todayData.date}`
    : 'TODAY';

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: p.bg }]}
      contentContainerStyle={styles.content}
    >
      <View style={[styles.blob, { backgroundColor: p.accent }]} pointerEvents="none" />

      <Text style={[styles.dateLabel, { color: p.inkSoft }]}>{dateLabel}</Text>

      <ProgressRing done={doneCount} total={tasks.length} />

      <View style={styles.greetingBlock}>
        <Text style={[styles.greeting, { color: p.ink }]}>Good morning,</Text>
        <Text style={[styles.greetingName, { color: p.primaryDeep }]}>Maya.</Text>
      </View>

      <View style={[styles.divider, { backgroundColor: p.line }]} />

      <View style={styles.taskList}>
        {tasks.map(task => (
          <SwipeTaskCard key={task.id} task={task} onComplete={() => toggle(task.id)} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: {
    paddingTop: 64, paddingBottom: 40,
    paddingHorizontal: 24, gap: 24,
    alignItems: 'center',
  },

  blob: {
    position: 'absolute', top: -100, right: -100,
    width: 280, height: 280, borderRadius: 140, opacity: 0.3,
  },

  dateLabel: { fontSize: 12, fontWeight: '600', letterSpacing: 1, textTransform: 'uppercase' },

  ringWrap: { alignItems: 'center', justifyContent: 'center' },
  ringCenter: { position: 'absolute', alignItems: 'center' },
  ringPct: { fontSize: 28, fontFamily: 'Fraunces_400Regular', letterSpacing: -0.5 },
  ringSubLabel: { fontSize: 11, fontWeight: '500', letterSpacing: 0.2, marginTop: 2 },

  greetingBlock: { alignItems: 'center' },
  greeting: { fontSize: 28, fontFamily: 'Fraunces_400Regular', letterSpacing: -0.5 },
  greetingName: { fontSize: 28, fontFamily: 'Fraunces_400Regular_Italic', letterSpacing: -0.5 },

  divider: { width: 40, height: 1, borderRadius: 1 },

  taskList: { width: '100%', gap: 12 },

  swipeWrap: { borderRadius: 20, overflow: 'hidden', width: '100%' },

  revealBg: {
    position: 'absolute', inset: 0,
    justifyContent: 'center', paddingLeft: 28,
  },
  revealText: { color: '#fff', fontSize: 15, fontWeight: '700' },

  card: {
    borderRadius: 20,
    paddingVertical: 18, paddingHorizontal: 20,
    alignItems: 'center', gap: 6,
  },

  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginBottom: 2 },
  badgeText: { fontSize: 11, fontWeight: '700', color: '#3a3a3a' },

  taskTitle: { fontSize: 16, fontWeight: '600', letterSpacing: -0.3, textAlign: 'center' },
  strikethrough: { textDecorationLine: 'line-through' },

  taskMeta: { fontSize: 12.5, fontWeight: '500' },

  taskNote: {
    fontSize: 13, fontStyle: 'italic',
    lineHeight: 19, letterSpacing: -0.1,
    textAlign: 'center', paddingHorizontal: 8, marginTop: 4,
  },
});

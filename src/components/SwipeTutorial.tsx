/**
 * SwipeTutorial — first-run coach-mark overlay for the Swipe screen. A dark scrim dims the whole
 * screen; each step draws a glowing, gently pulsing ROUNDED "spotlight" hole over a real screen
 * element (deck / action buttons / tab bar) — the dark mask's hole is rounded (4 rects + 4 rounded
 * corner patches) so it matches the red frame's corner radius — plus a caption card. The Swipe
 * screen measures the elements and passes their window rects; a fraction-based fallback is used
 * until the measurements arrive. Guest-friendly.
 */
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Dimensions, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useT } from '@/i18n';

/** AsyncStorage flag key for the swipe tutorial (bump the vN to re-show for everyone). */
export const TUTORIAL_KEY = 'swipescout.tutorial.v3';

const { width: W, height: H } = Dimensions.get('window');

export type Region = { top: number; left: number; width: number; height: number };

const PAD = 8; // breathing room added around the measured element
const HOLE_R = 22; // spotlight corner radius (frame + mask hole share this)

const STEP_META = [
  { titleKey: 'tutorial.deckTitle', bodyKey: 'tutorial.deckBody' },
  { titleKey: 'tutorial.buttonsTitle', bodyKey: 'tutorial.buttonsBody' },
  { titleKey: 'tutorial.tabsTitle', bodyKey: 'tutorial.tabsBody' },
];

// Fraction fallback (used only until the real element rects are measured).
const FALLBACK: Region[] = [
  { top: H * 0.2, left: 14, width: W - 28, height: H * 0.44 },
  { top: H * 0.78, left: 12, width: W - 24, height: H * 0.1 },
  { top: H - 96, left: 24, width: W - 48, height: 66 },
];

export function SwipeTutorial({ regions, onDone }: { regions?: Region[]; onDone: () => void }) {
  const scheme = useColorScheme() ?? 'dark';
  const c = Colors[scheme];
  const t = useT();
  const [i, setI] = useState(0);

  const pulse = useSharedValue(0);
  useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 900 }), -1, true);
  }, [pulse]);

  const frameStyle = useAnimatedStyle(() => ({
    opacity: 0.65 + 0.35 * pulse.value,
    transform: [{ scale: 1 + 0.01 * pulse.value }],
  }));

  const last = i === STEP_META.length - 1;
  const next = () => (last ? onDone() : setI((n) => n + 1));

  // Inflate the (measured or fallback) rect by PAD so the highlight encloses the content.
  const raw = (regions && regions[i]) || FALLBACK[i];
  const r: Region = {
    top: raw.top - PAD,
    left: raw.left - PAD,
    width: raw.width + PAD * 2,
    height: raw.height + PAD * 2,
  };
  const right = r.left + r.width;
  const bottom = r.top + r.height;

  // Caption card: below the deck (step 0); parked in the upper area for the low regions.
  const rawCaptionTop = i === 0 ? bottom + 16 : H * 0.42;
  const captionTop = Math.max(H * 0.08, Math.min(rawCaptionTop, H - 260));

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onDone} statusBarTranslucent>
      <View style={styles.fill}>
        {/* Dark mask around a ROUNDED hole: 4 edge rects + 4 rounded corner patches. */}
        <View style={[styles.mask, { top: 0, left: 0, right: 0, height: r.top }]} />
        <View style={[styles.mask, { top: bottom, left: 0, right: 0, bottom: 0 }]} />
        <View style={[styles.mask, { top: r.top, left: 0, width: r.left, height: r.height }]} />
        <View style={[styles.mask, { top: r.top, left: right, right: 0, height: r.height }]} />
        {/* corner patches fill each corner minus a quarter-disc, rounding the hole to HOLE_R */}
        <View style={[styles.mask, { top: r.top, left: r.left, width: HOLE_R, height: HOLE_R, borderBottomRightRadius: HOLE_R }]} />
        <View style={[styles.mask, { top: r.top, left: right - HOLE_R, width: HOLE_R, height: HOLE_R, borderBottomLeftRadius: HOLE_R }]} />
        <View style={[styles.mask, { top: bottom - HOLE_R, left: r.left, width: HOLE_R, height: HOLE_R, borderTopRightRadius: HOLE_R }]} />
        <View style={[styles.mask, { top: bottom - HOLE_R, left: right - HOLE_R, width: HOLE_R, height: HOLE_R, borderTopLeftRadius: HOLE_R }]} />

        {/* Spotlight frame */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.frame,
            frameStyle,
            {
              top: r.top,
              left: r.left,
              width: r.width,
              height: r.height,
              borderColor: c.primary,
              shadowColor: c.primary,
            },
          ]}
        />

        {/* Caption card */}
        <View style={[styles.card, { top: captionTop, backgroundColor: c.surface }]}>
          <Text style={[styles.title, { color: c.text }]}>{t(STEP_META[i].titleKey)}</Text>
          <Text style={[styles.body, { color: c.muted }]}>{t(STEP_META[i].bodyKey)}</Text>

          <View style={styles.controls}>
            <Pressable hitSlop={8} onPress={onDone}>
              <Text style={[styles.skip, { color: c.muted }]}>{t('tutorial.skip')}</Text>
            </Pressable>

            <View style={styles.dots}>
              {STEP_META.map((_, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.dot,
                    { backgroundColor: idx === i ? c.primary : c.muted, width: idx === i ? 18 : 6 },
                  ]}
                />
              ))}
            </View>

            <Pressable
              onPress={next}
              style={({ pressed }) => [styles.nextBtn, { backgroundColor: c.primary, opacity: pressed ? 0.85 : 1 }]}
            >
              <Text style={styles.nextText}>{last ? t('tutorial.gotIt') : t('common.next')}</Text>
              {!last ? <Ionicons name="arrow-forward" size={16} color="#fff" /> : null}
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  mask: { position: 'absolute', backgroundColor: 'rgba(0,0,0,0.82)' },
  frame: {
    position: 'absolute',
    borderRadius: HOLE_R,
    borderWidth: 3,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 16,
    elevation: 12,
  },
  card: {
    position: 'absolute',
    left: 20,
    right: 20,
    borderRadius: 20,
    padding: 18,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 14,
  },
  title: { fontSize: 19, fontWeight: '900' },
  body: { fontSize: 14, lineHeight: 20 },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  skip: { fontSize: 14, fontWeight: '700' },
  dots: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  dot: { height: 6, borderRadius: 3 },
  nextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
  },
  nextText: { color: '#fff', fontSize: 15, fontWeight: '800' },
});

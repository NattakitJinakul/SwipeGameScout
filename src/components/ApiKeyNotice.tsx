/**
 * ApiKeyNotice — friendly, on-brand empty state shown when the IGDB API key is missing
 * (e.g. a fresh clone with no .env). Explains what to do in 3 short steps instead of a
 * generic "couldn't load" error, so the app never looks broken. See src/api/igdb.ts.
 */
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useT } from '@/i18n';

export function ApiKeyNotice() {
  const scheme = useColorScheme() ?? 'dark';
  const c = Colors[scheme];
  const t = useT();

  const steps = [t('apiKey.step1'), t('apiKey.step2'), t('apiKey.step3')];

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[c.primary, '#FF5A67']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.iconWrap, { shadowColor: c.primary }]}
      >
        <Ionicons name="key" size={40} color="#fff" />
      </LinearGradient>

      <Text style={[styles.title, { color: c.text }]}>{t('apiKey.title')}</Text>
      <Text style={[styles.body, { color: c.muted }]}>{t('apiKey.body')}</Text>

      <View style={[styles.card, { backgroundColor: c.surface }]}>
        {steps.map((s, i) => (
          <View key={i} style={styles.step}>
            <View style={[styles.num, { backgroundColor: c.primary }]}>
              <Text style={styles.numText}>{i + 1}</Text>
            </View>
            <Text style={[styles.stepText, { color: c.text }]}>{s}</Text>
          </View>
        ))}
      </View>

      <View style={styles.hintRow}>
        <Ionicons name="information-circle-outline" size={15} color={c.muted} />
        <Text style={[styles.hint, { color: c.muted }]}>{t('apiKey.hint')}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28, gap: 10 },
  iconWrap: {
    width: 88,
    height: 88,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
  },
  title: { fontSize: 21, fontWeight: '900', textAlign: 'center' },
  body: { fontSize: 14, textAlign: 'center', lineHeight: 20, maxWidth: 320, marginBottom: 6 },
  card: { alignSelf: 'stretch', borderRadius: 18, padding: 16, gap: 14, marginTop: 4 },
  step: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  num: { width: 26, height: 26, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  numText: { color: '#fff', fontWeight: '900', fontSize: 13 },
  stepText: { flex: 1, fontSize: 14, fontWeight: '600', lineHeight: 19 },
  hintRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12, maxWidth: 320 },
  hint: { flex: 1, fontSize: 12.5, lineHeight: 17 },
});

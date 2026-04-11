import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import * as Haptics from 'expo-haptics';

export default function SuccessScreen({ navigation, route }: any) {
  const { t } = useTranslation();
  const { sentenceId } = route.params;
  const scaleAnim = new Animated.Value(0);

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Animated.spring(scaleAnim, { toValue: 1, friction: 6, tension: 100, useNativeDriver: true }).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[styles.content, { transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.starContainer}><Text style={styles.starEmoji}>⭐</Text></View>
        <Text style={styles.successText}>{t('game.success')}</Text>
        <Text style={styles.completeText}>{t('game.complete')}</Text>
        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={[styles.button, styles.nextButton]} onPress={() => navigation.navigate('SentenceSelect')}>
            <Text style={styles.nextButtonText}>{t('buttons.next')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={() => navigation.navigate('Game', { sentenceId })}>
            <Text style={styles.secondaryButtonText}>{t('buttons.replay')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.secondaryButtonText}>{t('buttons.home')}</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F7', justifyContent: 'center', alignItems: 'center' },
  content: { alignItems: 'center', paddingHorizontal: 40 },
  starContainer: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#FFEAA7', justifyContent: 'center', alignItems: 'center', marginBottom: 32, shadowColor: '#FFD93D', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 16 },
  starEmoji: { fontSize: 56 },
  successText: { fontSize: 32, fontWeight: '700', color: '#1C1C1E', marginBottom: 8, letterSpacing: -0.5 },
  completeText: { fontSize: 18, color: '#8E8E93', marginBottom: 48, fontWeight: '500' },
  buttonsContainer: { width: '100%', gap: 12 },
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, borderRadius: 16 },
  nextButton: { backgroundColor: '#34C759' },
  nextButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '600' },
  secondaryButton: { backgroundColor: '#FFFFFF' },
  secondaryButtonText: { color: '#007AFF', fontSize: 17, fontWeight: '600' },
});

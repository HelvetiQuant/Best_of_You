/**
 * Adaptive Feedback Component
 * Mostra suggerimenti contextuali basati sullo stato emotivo rilevato
 */

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import * as Haptics from 'expo-haptics';

interface AdaptiveFeedbackProps {
  state: 'normal' | 'struggling' | 'frustrated' | 'bored';
  suggestion?: {
    type: 'hint' | 'break' | 'simplify' | 'challenge' | null;
    message: string;
  };
  visible: boolean;
}

const STATE_CONFIG = {
  normal: { color: '#34C759', icon: '✓', bgColor: '#E8F5E9' },
  struggling: { color: '#FF9500', icon: '💡', bgColor: '#FFF3E0' },
  frustrated: { color: '#FF3B30', icon: '😌', bgColor: '#FFEBEE' },
  bored: { color: '#5856D6', icon: '🚀', bgColor: '#E8EAF6' },
};

export default function AdaptiveFeedback({ state, suggestion, visible }: AdaptiveFeedbackProps) {
  const fadeAnim = new Animated.Value(0);
  const translateY = new Animated.Value(-20);

  useEffect(() => {
    if (visible && state !== 'normal') {
      // Haptic feedback diverso per stato
      switch (state) {
        case 'frustrated':
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          break;
        case 'struggling':
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          break;
        case 'bored':
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          break;
      }

      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: 300, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.timing(fadeAnim, { toValue: 0, duration: 200, useNativeDriver: true }).start();
    }
  }, [visible, state]);

  if (!visible || state === 'normal' || !suggestion?.type) return null;

  const config = STATE_CONFIG[state];

  return (
    <Animated.View 
      style={[
        styles.container,
        { 
          backgroundColor: config.bgColor,
          opacity: fadeAnim,
          transform: [{ translateY }],
        }
      ]}
    >
      <View style={[styles.iconContainer, { backgroundColor: config.color }]}>
        <Text style={styles.icon}>{config.icon}</Text>
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: config.color }]}>
          {state === 'frustrated' ? 'Prenditi una pausa' : 
           state === 'struggling' ? 'Suggerimento' : 
           'Sfida!'}
        </Text>
        <Text style={styles.message}>{suggestion.message}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 22,
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  message: {
    fontSize: 14,
    color: '#3A3A3C',
    fontWeight: '500',
  },
});

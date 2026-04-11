import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import * as Haptics from 'expo-haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useApp } from '../context/AppContext';

export default function SettingsScreen({ navigation }: any) {
  const { t, i18n } = useTranslation();
  const { state, dispatch } = useApp();
  const { profile } = state;

  const handleLanguageChange = async (lang: 'en' | 'it') => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await i18n.changeLanguage(lang);
    await AsyncStorage.setItem('language', lang);
    dispatch({ type: 'SET_PROFILE', payload: { language: lang } });
  };

  const toggleSetting = async (key: 'soundEnabled' | 'hapticsEnabled') => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    dispatch({ type: 'SET_PROFILE', payload: { [key]: !profile[key] } });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t('buttons.settings')}</Text>
        <View style={styles.placeholder} />
      </View>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('settings.language')}</Text>
          <View style={styles.optionRow}>
            <TouchableOpacity style={[styles.languageButton, profile.language === 'en' && styles.languageButtonActive]} onPress={() => handleLanguageChange('en')}>
              <Text style={[styles.languageText, profile.language === 'en' && styles.languageTextActive]}>{t('settings.english')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.languageButton, profile.language === 'it' && styles.languageButtonActive]} onPress={() => handleLanguageChange('it')}>
              <Text style={[styles.languageText, profile.language === 'it' && styles.languageTextActive]}>{t('settings.italian')}</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('settings.difficulty')}</Text>
          <View style={styles.difficultyRow}>
            {[1, 2, 3, 4, 5].map((level) => (
              <TouchableOpacity key={level} style={[styles.difficultyButton, profile.difficultyLevel === level && styles.difficultyButtonActive]} onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); dispatch({ type: 'SET_PROFILE', payload: { difficultyLevel: level } }); }}>
                <Text style={[styles.difficultyText, profile.difficultyLevel === level && styles.difficultyTextActive]}>{level}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.section}>
          <View style={styles.toggleRow}><Text style={styles.toggleLabel}>{t('settings.sound')}</Text><Switch value={profile.soundEnabled} onValueChange={() => toggleSetting('soundEnabled')} trackColor={{ false: '#E5E5EA', true: '#34C759' }} thumbColor="#FFFFFF" /></View>
          <View style={styles.divider} />
          <View style={styles.toggleRow}><Text style={styles.toggleLabel}>{t('settings.haptics')}</Text><Switch value={profile.hapticsEnabled} onValueChange={() => toggleSetting('hapticsEnabled')} trackColor={{ false: '#E5E5EA', true: '#34C759' }} thumbColor="#FFFFFF" /></View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F7' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16 },
  backButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center' },
  backIcon: { fontSize: 22, color: '#007AFF' },
  title: { fontSize: 28, fontWeight: '700', color: '#1C1C1E' },
  placeholder: { width: 44 },
  content: { flex: 1, paddingHorizontal: 20 },
  section: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, marginBottom: 16 },
  sectionTitle: { fontSize: 17, fontWeight: '600', color: '#1C1C1E', marginBottom: 16 },
  optionRow: { flexDirection: 'row', gap: 12 },
  languageButton: { flex: 1, paddingVertical: 14, borderRadius: 12, backgroundColor: '#F2F2F7', alignItems: 'center' },
  languageButtonActive: { backgroundColor: '#007AFF' },
  languageText: { fontSize: 16, fontWeight: '600', color: '#3A3A3C' },
  languageTextActive: { color: '#FFFFFF' },
  difficultyRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  difficultyButton: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#F2F2F7', justifyContent: 'center', alignItems: 'center' },
  difficultyButtonActive: { backgroundColor: '#FF9500' },
  difficultyText: { fontSize: 18, fontWeight: '600', color: '#3A3A3C' },
  difficultyTextActive: { color: '#FFFFFF' },
  toggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  toggleLabel: { fontSize: 17, fontWeight: '500', color: '#1C1C1E' },
  divider: { height: 1, backgroundColor: '#E5E5EA', marginVertical: 12 },
});

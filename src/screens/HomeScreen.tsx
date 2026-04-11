import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import * as Haptics from 'expo-haptics';
import { useApp } from '../context/AppContext';

const { width } = Dimensions.get('window');
const CARD_SIZE = Math.min(width * 0.4, 180);

export default function HomeScreen({ navigation }: any) {
  const { t } = useTranslation();
  const { state, dispatch } = useApp();
  const { categories, profile } = state;

  const handleCategoryPress = async (category: typeof categories[0]) => {
    if (profile.hapticsEnabled) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    dispatch({ type: 'SET_CURRENT_CATEGORY', payload: category });
    navigation.navigate('SentenceSelect', { categoryId: category.id });
  };

  const handleSettingsPress = async () => {
    if (profile.hapticsEnabled) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    navigation.navigate('Settings');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('appName')}</Text>
        <TouchableOpacity 
          style={styles.settingsButton}
          onPress={handleSettingsPress}
        >
          <Text style={styles.settingsIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {categories.map((category, index) => (
            <TouchableOpacity
              key={category.id}
              style={[styles.categoryCard, { backgroundColor: category.color }, index % 2 === 0 ? { marginRight: 16 } : null]}
              onPress={() => handleCategoryPress(category)}
              activeOpacity={0.8}
            >
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <Text style={styles.categoryName}>{t(`categories.${category.id}`)}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F7' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16 },
  title: { fontSize: 34, fontWeight: '700', color: '#1C1C1E', letterSpacing: -0.5 },
  settingsButton: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
  settingsIcon: { fontSize: 24 },
  content: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 40 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  categoryCard: { width: CARD_SIZE, height: CARD_SIZE, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 4 },
  categoryIcon: { fontSize: 56, marginBottom: 12 },
  categoryName: { fontSize: 18, fontWeight: '600', color: '#1C1C1E', textAlign: 'center', letterSpacing: -0.3 },
});

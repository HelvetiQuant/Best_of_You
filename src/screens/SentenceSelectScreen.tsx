import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import * as Haptics from 'expo-haptics';
import { useApp } from '../context/AppContext';
import { Sentence } from '../types';

export default function SentenceSelectScreen({ navigation, route }: any) {
  const { t, i18n } = useTranslation();
  const { categoryId } = route.params;
  const { state, dispatch } = useApp();
  const { sentences, words, profile, progress } = state;

  const categorySentences = sentences.filter(s => s.categoryId === categoryId && s.difficulty <= profile.difficultyLevel + 1);

  const handleSentencePress = async (sentence: Sentence) => {
    if (profile.hapticsEnabled) await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    dispatch({ type: 'SET_CURRENT_SENTENCE', payload: sentence });
    navigation.navigate('Game', { sentenceId: sentence.id });
  };

  const renderSentenceCard = ({ item: sentence }: { item: Sentence }) => {
    const sentenceWords = sentence.words.sort((a, b) => a.order - b.order).map(sw => words.find(w => w.id === sw.wordId)).filter(Boolean);
    const isCompleted = progress.find(p => p.sentenceId === sentence.id)?.completed;
    const displayText = i18n.language === 'it' && sentence.textIt ? sentence.textIt : sentence.text;

    return (
      <TouchableOpacity style={[styles.sentenceCard, isCompleted && styles.completedCard]} onPress={() => handleSentencePress(sentence)} activeOpacity={0.8}>
        <View style={styles.sentenceImagePlaceholder}><Text style={styles.placeholderText}>🖼️</Text></View>
        <View style={styles.sentenceContent}>
          <Text style={styles.sentenceText}>{displayText}</Text>
          <View style={styles.wordsPreview}>
            {sentenceWords.map((word, index) => (
              <View key={index} style={styles.wordPill}>
                <Text style={styles.wordPillText}>{profile.language === 'it' && word?.textIt ? word.textIt : word?.text}</Text>
              </View>
            ))}
          </View>
          {isCompleted && <View style={styles.completedBadge}><Text style={styles.completedText}>✓</Text></View>}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(`categories.${categoryId}`)}</Text>
        <View style={styles.placeholder} />
      </View>
      <FlatList data={categorySentences} renderItem={renderSentenceCard} keyExtractor={(item) => item.id} contentContainerStyle={styles.list} showsVerticalScrollIndicator={false} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F7' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16 },
  backButton: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 6, elevation: 2 },
  backIcon: { fontSize: 24, color: '#007AFF', fontWeight: '600' },
  title: { fontSize: 28, fontWeight: '700', color: '#1C1C1E', letterSpacing: -0.5 },
  placeholder: { width: 50 },
  list: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 30 },
  sentenceCard: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
  completedCard: { borderWidth: 2, borderColor: '#34C759' },
  sentenceImagePlaceholder: { width: 80, height: 80, borderRadius: 16, backgroundColor: '#F2F2F7', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  placeholderText: { fontSize: 32 },
  sentenceContent: { flex: 1, justifyContent: 'center' },
  sentenceText: { fontSize: 20, fontWeight: '600', color: '#1C1C1E', marginBottom: 10, letterSpacing: -0.3 },
  wordsPreview: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  wordPill: { backgroundColor: '#E5E5EA', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  wordPillText: { fontSize: 14, color: '#3A3A3C', fontWeight: '500' },
  completedBadge: { position: 'absolute', top: 0, right: 0, width: 28, height: 28, borderRadius: 14, backgroundColor: '#34C759', justifyContent: 'center', alignItems: 'center' },
  completedText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions, Vibration } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import { useApp } from '../context/AppContext';
import { Word } from '../types';
import HelpOverlay from '../components/HelpOverlay';
import ProgressBar from '../components/ProgressBar';
import AdaptiveFeedback from '../components/AdaptiveFeedback';
import { useAdaptive } from '../hooks/useAdaptive';

const { width } = Dimensions.get('window');

export default function GameScreen({ navigation, route }: any) {
  const { t, i18n } = useTranslation();
  const { sentenceId } = route.params;
  const { state, dispatch } = useApp();
  const { currentSentence, words, profile, progress } = state;

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [selectedNodes, setSelectedNodes] = useState<string[]>([]);
  const [showHelp, setShowHelp] = useState(false);
  const [shakeAnimation] = useState(new Animated.Value(0));
  const [completed, setCompleted] = useState(false);
  const [lastTapTime, setLastTapTime] = useState<number>(Date.now());
  
  // Adaptive Difficulty Engine
  const { 
    isStruggling, 
    isFrustrated, 
    isBored, 
    suggestion, 
    recordResponse, 
    recordHelpRequest,
    completeSession 
  } = useAdaptive(profile.difficultyLevel);

  const sentenceWords = currentSentence 
    ? currentSentence.words.sort((a, b) => a.order - b.order).map(sw => words.find(w => w.id === sw.wordId)).filter(Boolean) as Word[]
    : [];
  
  const correctOrder = sentenceWords.map(w => w.id);

  useEffect(() => {
    if (currentSentence && profile.soundEnabled) {
      const text = i18n.language === 'it' && currentSentence.textIt ? currentSentence.textIt : currentSentence.text;
      Speech.speak(text, { language: i18n.language === 'it' ? 'it-IT' : 'en-US', rate: 0.8 });
    }
  }, [currentSentence]);

  const handleNodePress = async (wordId: string) => {
    if (completed) return;
    const expectedWordId = correctOrder[currentWordIndex];
    const responseTime = Date.now() - lastTapTime;
    
    if (wordId === expectedWordId) {
      // Risposta corretta
      if (profile.hapticsEnabled) await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setSelectedNodes(prev => [...prev, wordId]);
      setCurrentWordIndex(prev => prev + 1);
      
      // Registra per adaptive engine
      recordResponse(true, responseTime);
      
      if (currentWordIndex + 1 >= correctOrder.length) {
        setCompleted(true);
        setTimeout(() => handleCompletion(), 800);
      }
    } else {
      // Risposta errata
      if (profile.hapticsEnabled) Vibration.vibrate(50);
      
      // Registra errore per adaptive engine
      recordResponse(false, responseTime);
      
      Animated.sequence([
        Animated.timing(shakeAnimation, { toValue: 10, duration: 100, useNativeDriver: true }),
        Animated.timing(shakeAnimation, { toValue: -10, duration: 100, useNativeDriver: true }),
        Animated.timing(shakeAnimation, { toValue: 0, duration: 100, useNativeDriver: true }),
      ]).start();
    }
    
    setLastTapTime(Date.now());
  };

  const handleCompletion = () => {
    // Completa sessione e analizza performance
    const adjustment = completeSession();
    
    // Se c'è un cambio di livello, mostra notifica (in futuro)
    if (adjustment?.action === 'increase') {
      console.log('Livello aumentato a:', adjustment.newLevel);
    } else if (adjustment?.action === 'decrease') {
      console.log('Livello diminuito a:', adjustment.newLevel);
    }
    
    const existingProgress = progress.find(p => p.sentenceId === sentenceId);
    dispatch({ type: 'UPDATE_PROGRESS', payload: {
      sentenceId, successRate: 100, attempts: (existingProgress?.attempts || 0) + 1, lastSeen: new Date(), completed: true,
    }});
    navigation.navigate('Success', { sentenceId });
  };

  const handleAudioPress = async () => {
    if (profile.hapticsEnabled) await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentSentence) {
      const currentWord = sentenceWords[currentWordIndex];
      const text = i18n.language === 'it' && currentWord?.textIt ? currentWord.textIt : currentWord?.text;
      if (text) Speech.speak(text, { language: i18n.language === 'it' ? 'it-IT' : 'en-US', rate: 0.7 });
    }
  };

  const handleHelpPress = async () => {
    if (profile.hapticsEnabled) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setShowHelp(true);
    
    // Registra richiesta aiuto per adaptive engine
    recordHelpRequest();
  };

  const progressValue = sentenceWords.length > 0 ? currentWordIndex / sentenceWords.length : 0;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton} onPress={() => navigation.goBack()}>
          <Text style={styles.headerIcon}>←</Text>
        </TouchableOpacity>
        <ProgressBar progress={progressValue} />
        <TouchableOpacity style={styles.headerButton} onPress={handleAudioPress}>
          <Text style={styles.headerIcon}>🔊</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.targetArea}>
        <View style={styles.targetImagePlaceholder}><Text style={styles.targetIcon}>🖼️</Text></View>
        {currentSentence && <Text style={styles.targetText}>{i18n.language === 'it' && currentSentence.textIt ? currentSentence.textIt : currentSentence.text}</Text>}
      </View>

      {/* Adaptive Feedback */}
      <AdaptiveFeedback 
        state={isFrustrated ? 'frustrated' : isStruggling ? 'struggling' : isBored ? 'bored' : 'normal'}
        suggestion={suggestion}
        visible={isFrustrated || isStruggling || isBored}
      />

      <Animated.View style={[styles.nodesContainer, { transform: [{ translateX: shakeAnimation }] }]}>
        <View style={styles.nodesRow}>
          {sentenceWords.map((word) => {
            const isSelected = selectedNodes.includes(word.id);
            const isCurrent = correctOrder[currentWordIndex] === word.id;
            const displayText = profile.language === 'it' && word.textIt ? word.textIt : word.text;
            return (
              <TouchableOpacity
                key={word.id}
                style={[styles.node, { backgroundColor: isSelected ? '#34C759' : isCurrent && showHelp ? '#FFEAA7' : '#FFFFFF', borderColor: isSelected ? '#34C759' : '#E5E5EA', opacity: isSelected ? 0.5 : 1 }]}
                onPress={() => handleNodePress(word.id)}
                disabled={isSelected}
              >
                <Text style={[styles.nodeText, { color: isSelected ? '#FFFFFF' : '#1C1C1E' }]}>{displayText}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.helpButton} onPress={() => setShowHelp(true)}>
          <Text style={styles.helpIcon}>❓</Text>
          <Text style={styles.helpText}>{t('buttons.help')}</Text>
        </TouchableOpacity>
      </View>

      <HelpOverlay visible={showHelp} onClose={() => setShowHelp(false)} sentence={currentSentence} currentWordIndex={currentWordIndex} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F7' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  headerButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  headerIcon: { fontSize: 20, color: '#007AFF' },
  targetArea: { alignItems: 'center', paddingVertical: 24 },
  targetImagePlaceholder: { width: 200, height: 200, borderRadius: 24, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4, marginBottom: 20 },
  targetIcon: { fontSize: 80 },
  targetText: { fontSize: 24, fontWeight: '600', color: '#1C1C1E', textAlign: 'center', letterSpacing: -0.5, paddingHorizontal: 24 },
  nodesContainer: { flex: 1, justifyContent: 'center', paddingHorizontal: 20 },
  nodesRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 16 },
  node: { minWidth: 80, height: 60, paddingHorizontal: 20, borderRadius: 30, borderWidth: 2, justifyContent: 'center', alignItems: 'center', margin: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  nodeText: { fontSize: 20, fontWeight: '600', letterSpacing: -0.3 },
  footer: { paddingHorizontal: 20, paddingVertical: 24, alignItems: 'center' },
  helpButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', paddingHorizontal: 24, paddingVertical: 14, borderRadius: 28, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
  helpIcon: { fontSize: 20, marginRight: 8 },
  helpText: { fontSize: 17, fontWeight: '600', color: '#007AFF' },
});

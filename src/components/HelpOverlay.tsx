import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTranslation } from 'react-i18next';
import { Sentence } from '../types';

interface HelpOverlayProps {
  visible: boolean;
  onClose: () => void;
  sentence: Sentence | null;
  currentWordIndex: number;
}

export default function HelpOverlay({ visible, onClose, sentence }: HelpOverlayProps) {
  const { t } = useTranslation();

  const handleClose = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
      <View style={styles.overlay}>
        <View style={styles.content}>
          <View style={styles.iconContainer}><Text style={styles.icon}>💡</Text></View>
          <Text style={styles.helpText}>{t('game.helpLevels.highlightNode')}</Text>
          {sentence && <View style={styles.sentenceBox}><Text style={styles.sentenceText}>{sentence.text}</Text></View>}
          <TouchableOpacity style={styles.continueButton} onPress={handleClose}>
            <Text style={styles.continueText}>{t('buttons.continue')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.6)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  content: { backgroundColor: '#FFFFFF', borderRadius: 24, padding: 32, width: '100%', maxWidth: 360, alignItems: 'center' },
  iconContainer: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#FFEAA7', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  icon: { fontSize: 36 },
  helpText: { fontSize: 22, fontWeight: '600', color: '#1C1C1E', textAlign: 'center', marginBottom: 20 },
  sentenceBox: { backgroundColor: '#F2F2F7', borderRadius: 16, padding: 20, marginBottom: 24, width: '100%' },
  sentenceText: { fontSize: 20, fontWeight: '500', color: '#3A3A3C', textAlign: 'center' },
  continueButton: { backgroundColor: '#007AFF', paddingVertical: 16, paddingHorizontal: 32, borderRadius: 14, minWidth: 160 },
  continueText: { color: '#FFFFFF', fontSize: 17, fontWeight: '600', textAlign: 'center' },
});

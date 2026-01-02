import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Phrase } from '../types';

interface PhraseCardProps {
  phrase: Phrase;
  onPlayAudio: () => void;
  showAnswer?: boolean;
}

export const PhraseCard: React.FC<PhraseCardProps> = ({ 
  phrase, 
  onPlayAudio, 
  showAnswer = true 
}) => {
  return (
    <View style={styles.card}>
      <Text style={styles.english}>{phrase.englishText}</Text>
      
      {showAnswer && (
        <>
          <Text style={styles.nepali}>{phrase.nepaliText}</Text>
          <Text style={styles.romanized}>{phrase.romanizedText}</Text>
        </>
      )}
      
      <TouchableOpacity style={styles.audioButton} onPress={onPlayAudio}>
        <Text style={styles.audioButtonText}>🔊 Play Audio</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  english: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  nepali: {
    fontSize: 32,
    fontWeight: '700',
    color: '#3B82F6',
    marginBottom: 8,
    textAlign: 'center',
  },
  romanized: {
    fontSize: 18,
    color: '#6B7280',
    marginBottom: 16,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  audioButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  audioButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Audio } from 'expo-av';
import { useLessonStore } from '../../store/lessonStore';
import { PhraseCard } from '../../components/PhraseCard';
import { ProgressBar } from '../../components/ProgressBar';

export default function LessonDetailScreen() {
  const { id } = useLocalSearchParams();
  const { currentLesson, isLoading, fetchLessonById } = useLessonStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (id) {
      fetchLessonById(id as string);
    }
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [id]);

  const playAudio = async (audioUrl: string) => {
    try {
      if (sound) {
        await sound.unloadAsync();
      }
      
      // Note: In production, replace with real audio URLs
      // For now, this will show an alert since URLs are placeholders
      // Alert.alert('Audio', 'Audio playback would play here with real URLs');
      
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: audioUrl }
      );
      setSound(newSound);
      await newSound.playAsync();
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  if (!currentLesson || !currentLesson.phrases) {
    return (
      <View style={styles.loading}>
        <Text>Lesson not found</Text>
      </View>
    );
  }

  const phrases = currentLesson.phrases;
  const currentPhrase = phrases[currentIndex];

  const handleNext = () => {
    if (currentIndex < phrases.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleStartPractice = () => {
    router.push(`/practice/${id}`);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{currentLesson.title}</Text>
          <Text style={styles.category}>{currentLesson.category}</Text>
        </View>

        <ProgressBar current={currentIndex + 1} total={phrases.length} />

        <PhraseCard
          phrase={currentPhrase}
          onPlayAudio={() => playAudio(currentPhrase.audioUrl)}
        />

        <View style={styles.navigation}>
          <TouchableOpacity
            style={[styles.navButton, currentIndex === 0 && styles.navButtonDisabled]}
            onPress={handlePrevious}
            disabled={currentIndex === 0}
          >
            <Text style={styles.navButtonText}>← Previous</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.navButton,
              currentIndex === phrases.length - 1 && styles.navButtonDisabled,
            ]}
            onPress={handleNext}
            disabled={currentIndex === phrases.length - 1}
          >
            <Text style={styles.navButtonText}>Next →</Text>
          </TouchableOpacity>
        </View>

        {currentIndex === phrases.length - 1 && (
          <TouchableOpacity
            style={styles.practiceButton}
            onPress={handleStartPractice}
          >
            <Text style={styles.practiceButtonText}>Start Practice</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  header: {
    padding: 24,
    backgroundColor: '#3B82F6',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
  },
  category: {
    fontSize: 16,
    color: '#E0E7FF',
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    gap: 12,
  },
  navButton: {
    flex: 1,
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  navButtonDisabled: {
    backgroundColor: '#E5E7EB',
  },
  navButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  practiceButton: {
    margin: 16,
    backgroundColor: '#10B981',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  practiceButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
});

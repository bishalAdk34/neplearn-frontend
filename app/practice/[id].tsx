import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useLessonStore } from '../../store/lessonStore';
import { useProgressStore } from '../../store/progressStore';
import { useAuthStore } from '../../store/authStore';
import { ProgressBar } from '../../components/ProgressBar';

export default function PracticeScreen() {
  const { id } = useLocalSearchParams();
  const { currentLesson, fetchLessonById } = useLessonStore();
  const { saveProgress } = useProgressStore();
  const { loadUser } = useAuthStore();
  const router = useRouter();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    if (id) {
      fetchLessonById(id as string);
    }
  }, [id]);

  if (!currentLesson || !currentLesson.phrases) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  const phrases = currentLesson.phrases;
  const currentPhrase = phrases[currentIndex];
  const isLastPhrase = currentIndex === phrases.length - 1;

  const handleShowAnswer = () => {
    setShowAnswer(true);
  };

  const handleCorrect = () => {
    setScore(score + 1);
    moveToNext();
  };

  const handleIncorrect = () => {
    moveToNext();
  };

  const moveToNext = () => {
    setShowAnswer(false);
    if (isLastPhrase) {
      finishPractice();
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const finishPractice = async () => {
    const finalScore = Math.round((score / phrases.length) * 100);
    const completed = finalScore >= 70;

    try {
      await saveProgress({
        lessonId: id as string,
        completed,
        score: finalScore,
      });

      // Reload user to get updated XP
      await loadUser();

      Alert.alert(
        completed ? 'Congratulations! 🎉' : 'Good Try!',
        `You scored ${finalScore}%\n${completed ? 'Lesson completed!' : 'Try again to master it!'}`,
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to save progress');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Practice Mode</Text>
        <Text style={styles.subtitle}>{currentLesson.title}</Text>
      </View>

      <ProgressBar current={currentIndex + 1} total={phrases.length} />

      <View style={styles.content}>
        <View style={styles.questionCard}>
          <Text style={styles.question}>
            What is the Nepali translation?
          </Text>
          <Text style={styles.english}>{currentPhrase.englishText}</Text>

          {showAnswer && (
            <View style={styles.answerSection}>
              <Text style={styles.nepali}>{currentPhrase.nepaliText}</Text>
              <Text style={styles.romanized}>{currentPhrase.romanizedText}</Text>
            </View>
          )}
        </View>

        {!showAnswer ? (
          <TouchableOpacity
            style={styles.showButton}
            onPress={handleShowAnswer}
          >
            <Text style={styles.showButtonText}>Show Answer</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.answerButtons}>
            <TouchableOpacity
              style={[styles.answerButton, styles.incorrectButton]}
              onPress={handleIncorrect}
            >
              <Text style={styles.answerButtonText}>❌ Incorrect</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.answerButton, styles.correctButton]}
              onPress={handleCorrect}
            >
              <Text style={styles.answerButtonText}>✓ Correct</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.scoreContainer}>
          <Text style={styles.scoreText}>
            Score: {score}/{currentIndex + (showAnswer ? 1 : 0)}
          </Text>
        </View>
      </View>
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
  header: {
    padding: 24,
    backgroundColor: '#10B981',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#D1FAE5',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  questionCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    minHeight: 250,
  },
  question: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 16,
  },
  english: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 24,
  },
  answerSection: {
    borderTopWidth: 2,
    borderTopColor: '#E5E7EB',
    paddingTop: 24,
  },
  nepali: {
    fontSize: 36,
    fontWeight: '700',
    color: '#10B981',
    marginBottom: 8,
    textAlign: 'center',
  },
  romanized: {
    fontSize: 20,
    color: '#6B7280',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  showButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  showButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  answerButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  answerButton: {
    flex: 1,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  correctButton: {
    backgroundColor: '#10B981',
  },
  incorrectButton: {
    backgroundColor: '#EF4444',
  },
  answerButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  scoreContainer: {
    marginTop: 24,
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '600',
  },
});
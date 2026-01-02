
import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useLessonStore } from '../../store/lessonStore';
import { useProgressStore } from '../../store/progressStore';
import { LessonCard } from '../../components/LessonCard';

export default function LessonsScreen() {
  const { lessons, isLoading, fetchLessons } = useLessonStore();
  const { progressList, getLessonProgress } = useProgressStore();
  const router = useRouter();

  useEffect(() => {
    fetchLessons();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>All Lessons</Text>
        <Text style={styles.subtitle}>{lessons.length} beginner lessons</Text>
      </View>

      <View style={styles.lessonList}>
        {lessons.map((lesson) => {
          const progress = getLessonProgress(lesson.id);
          return (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              progress={progress}
              onPress={() => router.push(`/lesson/${lesson.id}`)}
            />
          );
        })}
      </View>
    </ScrollView>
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
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  lessonList: {
    padding: 16,
  },
});

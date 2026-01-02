import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Lesson } from '../types';

interface LessonCardProps {
  lesson: Lesson;
  progress?: { completed: boolean; score: number };
  onPress: () => void;
}

export const LessonCard: React.FC<LessonCardProps> = ({ lesson, progress, onPress }) => {
  const categoryColors = {
    TRAVEL: '#3B82F6',
    FAMILY: '#10B981',
    FUN: '#F59E0B',
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={[styles.categoryBadge, { backgroundColor: categoryColors[lesson.category] }]}>
        <Text style={styles.categoryText}>{lesson.category}</Text>
      </View>
      
      <Text style={styles.title}>{lesson.title}</Text>
      <Text style={styles.phraseCount}>{lesson.phraseCount || 0} phrases</Text>
      
      {progress && (
        <View style={styles.progressContainer}>
          {progress.completed ? (
            <Text style={styles.completed}>✓ Completed ({progress.score}%)</Text>
          ) : (
            <Text style={styles.inProgress}>In Progress ({progress.score}%)</Text>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  categoryText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  phraseCount: {
    fontSize: 14,
    color: '#6B7280',
  },
  progressContainer: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  completed: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: '600',
  },
  inProgress: {
    color: '#F59E0B',
    fontSize: 14,
    fontWeight: '600',
  },
});

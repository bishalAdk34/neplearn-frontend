import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../store/authStore';
import { useProgressStore } from '../../store/progressStore';

export default function ProfileScreen() {
  const { user, logout } = useAuthStore();
  const { progressList } = useProgressStore();
  const router = useRouter();

  const completedLessons = progressList.filter((p) => p.completed);
  const totalScore = completedLessons.reduce((sum, p) => sum + p.score, 0);
  const avgScore = completedLessons.length > 0 
    ? Math.round(totalScore / completedLessons.length) 
    : 0;

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.email}>{user?.email}</Text>
        <Text style={styles.role}>{user?.role}</Text>
      </View>

      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Your Stats</Text>
        
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Total XP</Text>
          <Text style={styles.statValue}>{user?.xp || 0}</Text>
        </View>
        
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Current Streak</Text>
          <Text style={styles.statValue}>{user?.streak || 0} days</Text>
        </View>
        
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Completed Lessons</Text>
          <Text style={styles.statValue}>{completedLessons.length}</Text>
        </View>
        
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Average Score</Text>
          <Text style={styles.statValue}>{avgScore}%</Text>
        </View>
      </View>

      <View style={styles.recentProgress}>
        <Text style={styles.sectionTitle}>Recent Progress</Text>
        {progressList.slice(0, 5).map((progress) => (
          <View key={progress.id} style={styles.progressItem}>
            <Text style={styles.progressTitle}>{progress.lessonTitle}</Text>
            <Text style={[
              styles.progressStatus,
              { color: progress.completed ? '#10B981' : '#F59E0B' }
            ]}>
              {progress.completed ? 'Completed' : 'In Progress'} - {progress.score}%
            </Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    padding: 24,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  email: {
    fontSize: 24,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
  },
  role: {
    fontSize: 14,
    color: '#E0E7FF',
  },
  statsSection: {
    margin: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  statLabel: {
    fontSize: 16,
    color: '#6B7280',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  recentProgress: {
    margin: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
  },
  progressItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  progressStatus: {
    fontSize: 14,
  },
  logoutButton: {
    margin: 16,
    backgroundColor: '#EF4444',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  logoutText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
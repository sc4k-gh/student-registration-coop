import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/client.js';
import { ErrorView, LoadingView } from '../components/StateViews.js';

export default function DashboardScreen({ navigation }) {
  // Fetch students, teachers, programs, and pending registrations from the backend.
  const {
    data: students,
    isLoading: studentsLoading,
    isError: studentsError,
    refetch: refetchStudents,
  } = useQuery({
    queryKey: ['students'],
    queryFn: () => apiClient.get('/admin/students'),
  });

  const {
    data: teachers,
    isLoading: teachersLoading,
    isError: teachersError,
    refetch: refetchTeachers,
  } = useQuery({
    queryKey: ['teachers'],
    queryFn: () => apiClient.get('/admin/teachers'),
  });

  const {
    data: programs,
    isLoading: programsLoading,
    isError: programsError,
    refetch: refetchPrograms,
  } = useQuery({
    queryKey: ['programs'],
    queryFn: () => apiClient.get('/programs'),
  });

  const {
    data: pendingRegistrations,
    isLoading: registrationsLoading,
    isError: registrationsError,
    refetch: refetchRegistrations,
  } = useQuery({
    queryKey: ['admin-registrations'],
    queryFn: () => apiClient.get('/admin/registrations'),
  });

  // Retry all dashboard data requests together.
  const refetchDashboard = () => Promise.all([
    refetchStudents(),
    refetchTeachers(),
    refetchPrograms(),
    refetchRegistrations(),
  ]);

  if (studentsLoading || teachersLoading || programsLoading || registrationsLoading) {
    return <LoadingView />;
  }

  // Show the shared error view if any dashboard request failed.
  if (studentsError || teachersError || programsError || registrationsError) {
    return (
      <ErrorView
        message="Error loading dashboard."
        onRetry={refetchDashboard}
      />
    );
  }

  const pendingCount = pendingRegistrations?.length ?? 0;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Dashboard</Text>

      <Pressable
        style={[styles.card, pendingCount > 0 && styles.pendingCardHighlight]}
        onPress={() => navigation.navigate('Registrations')}
      >
        <Text style={styles.cardTitle}>Pending Registrations</Text>
        <Text style={[styles.cardValue, pendingCount > 0 && styles.pendingValueHighlight]}>
          {pendingRegistrations?.length ?? '-'}
        </Text>
      </Pressable>

      <Pressable
        style={styles.card}
        onPress={() => navigation.navigate('Students')}
      >
        <Text style={styles.cardTitle}>Total Students</Text>
        <Text style={styles.cardValue}>{students?.length ?? '-'}</Text>
      </Pressable>

      <Pressable
        style={styles.card}
        onPress={() => navigation.navigate('Teachers')}
      >
        <Text style={styles.cardTitle}>Total Teachers</Text>
        <Text style={styles.cardValue}>{teachers?.length ?? '-'}</Text>
      </Pressable>

      <Pressable
        style={styles.card}
        onPress={() => navigation.navigate('Courses')}
      >
        <Text style={styles.cardTitle}>Active Courses</Text>
        <Text style={styles.cardValue}>
          {programs?.filter(p => p.status === 'active').length ?? '-'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 20,
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 3, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  pendingCardHighlight: {
    backgroundColor: '#FFF7ED',
    borderWidth: 2,
    borderColor: '#F97316',
  },
  cardTitle: {
    fontSize: 16,
    color: '#666',
  },
  cardValue: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 5,
  },
  pendingValueHighlight: {
    color: '#EA580C',
  },
});

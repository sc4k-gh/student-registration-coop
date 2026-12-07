import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../../api/client.js';
import { ErrorView, LoadingView, EmptyState } from '../../components/StateViews.js';

// Flattens student registrations into a single list for display.
export function flattenRegistrations(data) {
  if (!data) return [];
  return data.flatMap(student =>
    student.registrations?.map(reg => ({
      ...reg,
      student_name: student.student_name,
      student_age: student.age,
    })) || []
  );
}

export default function MyRegistrations() {
  // Fetch all registrations of the current logged in user.
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['registrations'],
    queryFn: () => apiClient.get('/registrations/my'),
  });

  const allRegistrations = flattenRegistrations(data);

  if (isLoading) return <LoadingView />;
  if (isError) {
    return (
      <ErrorView
        message="Error loading registrations."
        onRetry={refetch}
      />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Registrations</Text>
      <FlatList
        data={allRegistrations}
        keyExtractor={(item) => String(item.id)}
        ListEmptyComponent={<EmptyState text="No registrations yet" />}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.student_name}</Text>
            <Text>Age: {item.student_age}</Text>
            <Text>Program: {item.programs?.name || 'N/A'}</Text>
            <Text>
              Time Slot: {item.time_slots?.day_of_week || 'N/A'}{' '}
              {item.time_slots?.start_time && item.time_slots?.end_time
                ? `${item.time_slots.start_time}-${item.time_slots.end_time}`
                : ''}
            </Text>
            <Text>Mode: {item.time_slots?.mode || 'N/A'}</Text>
            {item.time_slots?.locations?.name ? (
              <Text>Location: {item.time_slots.locations.name}</Text>
            ) : null}

            <View
              style={[
                styles.badge,
                item.status === 'approved' && styles.badgeApproved,
                item.status === 'rejected' && styles.badgeRejected,
                item.status === 'pending' && styles.badgePending,
              ]}
            >
              <Text
                style={[
                  styles.badgeText,
                  item.status === 'approved' && styles.badgeTextApproved,
                  item.status === 'rejected' && styles.badgeTextRejected,
                  item.status === 'pending' && styles.badgeTextPending,
                ]}
              >
                {item.status?.toUpperCase() || 'UNKNOWN'}
              </Text>
            </View>
          </View>
        )}
      />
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
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
    backgroundColor: '#E5E7EB',
  },
  badgeApproved: {
    backgroundColor: '#DCFCE7',
  },
  badgeRejected: {
    backgroundColor: '#FEE2E2',
  },
  badgePending: {
    backgroundColor: '#FFEDD5',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
  },
  badgeTextApproved: {
    color: '#15803D',
  },
  badgeTextRejected: {
    color: '#B91C1C',
  },
  badgeTextPending: {
    color: '#C2410C',
  },
});

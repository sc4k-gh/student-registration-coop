
import React, { useMemo } from 'react';
import { View, Text, SectionList } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useRoute } from '@react-navigation/native';
import apiClient from '../api/client.js';
import { listStyles as styles } from '../styles/listStyles.js';
import { formatDay, formatSlot, sortSlots } from '../utils/format.js';

export default function TeacherStudentsPage(props) {
  const hookRoute = useRoute();
  const activeRoute = props.route || hookRoute;
  const { id, name } = activeRoute.params || {};

  const { data, isLoading, isError } = useQuery({
    queryKey: ['teacher-students', id],
    queryFn: () => apiClient.get(`/admin/teachers/${id}/students`),
    enabled: !!id,
  });

  // Group students by day, using the shared sorting and formatting functions.
  const sections = useMemo(() => {
    if (!Array.isArray(data)) return [];

    const groupedByDay = {};

    sortSlots(data).forEach((slot) => {
      const day = slot.day_of_week;

      if (!groupedByDay[day]) {
        groupedByDay[day] = {
          dayKey: day,
          title: formatDay(day),
          data: [],
        };
      }

      const studentsInSlot = (slot.registrations || [])
        .map((reg) => reg.students)
        .filter(Boolean)
        .map((student) => ({
          ...student,
          slotLabel: formatSlot(slot),
        }));

      groupedByDay[day].data.push(...studentsInSlot);
    });

    return Object.values(groupedByDay)
      .filter((section) => section.data.length > 0);
  }, [data]);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.container}>
        <Text>Error loading students.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        {name ? `${name}'s Students` : 'Students'}
      </Text>

      <SectionList
        sections={sections}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        ListEmptyComponent={
          <Text>No students assigned to this teacher yet.</Text>
        }
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionHeader}>{title}</Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.itemTitle}>{item.student_name}</Text>
            <Text>Time Slot: {item.slotLabel}</Text>
            <Text>Age: {item.age}</Text>
            <Text>Student Email: {item.student_email}</Text>
            <Text>Student Phone: {item.student_phone}</Text>
            <Text>Parent: {item.parent_name} ({item.parent_phone})</Text>
          </View>
        )}
      />
    </View>
  );
}

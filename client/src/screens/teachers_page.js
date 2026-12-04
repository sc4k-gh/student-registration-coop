
import React from 'react';
import { View, Text, FlatList, Button, Pressable } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useNavigation } from '@react-navigation/native';

import apiClient from '../api/client.js';
import { listStyles as styles } from '../styles/listStyles.js';
import { EmptyState, ErrorView, LoadingView } from '../components/StateViews.js';
import { formatSlot, sortSlots } from '../utils/format.js';

export default function TeachersPage() {
    // Fetch all teachers, with their name, courses, age, and time slots, from the backend.
    const { data, isLoading, isError, refetch } = useQuery({
        queryKey: ['teachers'],
        queryFn: () => apiClient.get('/admin/teachers'),
    });

    const navigation = useNavigation();

    console.log("Teacher Data: ", data);

    // Use the shared views for loading and failed requests.
    if (isLoading) return <LoadingView />;

    if (isError) {
        return <ErrorView message="Error loading teachers." onRetry={refetch} />;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Teachers</Text>

            <Button
                title="+ Add teacher"
                onPress={() => navigation.navigate('TeacherForm')}
            />

            <FlatList
                data={data}
                // Show this message when the request succeeds but returns no teachers.
                ListEmptyComponent={<EmptyState text="No teachers yet" />}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    const programs = item.time_slots
                        ?.map(slot => slot.programs?.name)
                        .filter(Boolean)
                        .join(', ');

                    const timeSlots = sortSlots(item.time_slots || [])
                        .map(formatSlot)
                        .join(', ');

                    return (
                        <Pressable
                            style={styles.card}
                            onPress={() =>
                                navigation.navigate('TeacherStudents', {
                                    id: item.id,
                                    name: item.name
                                })
                            }
                        >
                            <Text style={styles.itemTitle}>{item.name}</Text>
                            <Text>Email: {item.email}</Text>
                            <Text>Phone: {item.phone_number}</Text>
                            <Text>Courses: {programs || 'No courses assigned'}</Text>
                            <Text>Time Slots: {timeSlots || 'No time slots assigned'}</Text>
                        </Pressable>
                    );
                }}
            />
        </View>
    );
}


import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { useQuery } from '@tanstack/react-query';

import apiClient from '../api/client.js';
import { listStyles as styles } from '../styles/listStyles.js';
import { EmptyState, ErrorView, LoadingView } from '../components/StateViews.js';
import { formatSlot, sortSlots } from '../utils/format.js';

export default function CoursesPage() {
    // Fetch programs and their time slot information from the backend.
    const { data, isLoading, isError, refetch } = useQuery({
        queryKey: ['programs'],
        queryFn: () => apiClient.get('/programs'),
    });

    // Show a loading screen while courses are being fetched.
    if (isLoading) return <LoadingView />;

    // Show an error message if the request fails.
    if (isError) {
        return <ErrorView message="Error loading courses." onRetry={refetch} />;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Courses</Text>

            <FlatList
                data={data}
                // Show this message when there are no courses.
                ListEmptyComponent={<EmptyState text="No courses yet" />}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    const slotInfo = sortSlots(item.time_slots || [])
                        .map(slot => {
                            const formattedTime = formatSlot(slot);
                            const isFull = slot.current_count >= slot.max_capacity;

                            return `${formattedTime} (${slot.current_count}/${slot.max_capacity}${isFull ? ' - full' : ''})`;
                        })
                        .join(', ');

                    return (
                        <View style={styles.card}>
                            <Text style={styles.itemTitle}>{item.name}</Text>
                            <Text>Level: {item.level}</Text>
                            <Text>Age Range: {item.target_age}</Text>
                            <Text>Status: {item.status}</Text>
                            <Text>Description: {item.description}</Text>
                            <Text>Time Slots: {slotInfo || 'No slots assigned'}</Text>
                        </View>
                    );
                }}
            />
        </View>
    );
}

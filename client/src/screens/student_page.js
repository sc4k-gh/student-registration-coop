
import React, { useState } from 'react';
import {
    View,
    Text,
    FlatList,
    TextInput,
    StyleSheet,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/client.js';
import { listStyles as styles } from '../styles/listStyles.js';
import { EmptyState, ErrorView, LoadingView } from '../components/StateViews.js';

export default function StudentPage() {
    const [searchText, setSearchText] = useState('');
    const [selectedProgram, setSelectedProgram] = useState('');

    // Fetch all students and their registrations.
    const {
        data: students,
        isLoading: studentsLoading,
        isError: studentsError,
        refetch: refetchStudents,
    } = useQuery({
        queryKey: ['students'],
        queryFn: () => apiClient.get('/admin/students'),
    });

    // Reuse the existing programs query.
    const {
        data: programs,
        isLoading: programsLoading,
        isError: programsError,
        refetch: refetchPrograms,
    } = useQuery({
        queryKey: ['programs'],
        queryFn: () => apiClient.get('/programs'),
    });

    // Wait until both lists have loaded before displaying the page.
    if (studentsLoading || programsLoading) return <LoadingView />;

    if (studentsError || programsError) {
        return (
            <ErrorView
                message="Error loading students or programs."
                onRetry={() => {
                    refetchStudents();
                    refetchPrograms();
                }}
            />
        );
    }

    const allStudents = students ?? [];

    // Filter students by name and, when selected, by program.
    const filteredStudents = allStudents.filter((student) => {
        const matchesName = student.student_name
            ?.toLowerCase()
            .includes(searchText.trim().toLowerCase());

        const matchesProgram =
            !selectedProgram ||
            student.registrations?.some(
                (registration) =>
                    String(registration.program_id) === String(selectedProgram)
            );

        return matchesName && matchesProgram;
    });

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Students</Text>

            <TextInput
                style={pageStyles.searchInput}
                placeholder="Search students by name"
                value={searchText}
                onChangeText={setSearchText}
                autoCapitalize="none"
                autoCorrect={false}
            />

            <Text style={pageStyles.filterLabel}>Filter by program</Text>
            <View style={pageStyles.pickerContainer}>
                <Picker
                    selectedValue={selectedProgram}
                    onValueChange={setSelectedProgram}
                >
                    <Picker.Item label="All programs" value="" />
                    {programs?.map((program) => (
                        <Picker.Item
                            key={program.id}
                            label={program.name}
                            value={program.id}
                        />
                    ))}
                </Picker>
            </View>

            <FlatList
                data={filteredStudents}
                keyExtractor={(item) => String(item.id)}
                ListEmptyComponent={
                    <EmptyState
                        text={
                            allStudents.length === 0
                                ? 'No students yet'
                                : 'No students match'
                        }
                    />
                }
                renderItem={({ item }) => {
                    const registrations = item.registrations ?? [];

                    return (
                        <View style={styles.card}>
                            <Text style={styles.itemTitle}>
                                {item.student_name}
                            </Text>

                            <Text>Age: {item.age}</Text>

                            {registrations.length === 0 ? (
                                <Text>Not enrolled</Text>
                            ) : (
                                <View style={pageStyles.registrations}>
                                    {registrations.map((registration) => (
                                        <View
                                            key={registration.id}
                                            style={pageStyles.registration}
                                        >
                                            <Text>
                                                Program:{' '}
                                                {registration.programs?.name ?? 'N/A'}
                                            </Text>

                                            <View
                                                style={[
                                                    pageStyles.badge,
                                                    registration.status === 'pending' &&
                                                        pageStyles.badgePending,
                                                    registration.status === 'approved' &&
                                                        pageStyles.badgeApproved,
                                                    registration.status === 'rejected' &&
                                                        pageStyles.badgeRejected,
                                                ]}
                                            >
                                                <Text
                                                    style={[
                                                        pageStyles.badgeText,
                                                        registration.status === 'pending' &&
                                                            pageStyles.badgeTextPending,
                                                        registration.status === 'approved' &&
                                                            pageStyles.badgeTextApproved,
                                                        registration.status === 'rejected' &&
                                                            pageStyles.badgeTextRejected,
                                                    ]}
                                                >
                                                    {registration.status?.toUpperCase() || 'UNKNOWN'}
                                                </Text>
                                            </View>
                                        </View>
                                    ))}
                                </View>
                            )}

                            <Text>Parent: {item.parent_name}</Text>
                            <Text>Parent Email: {item.parent_email}</Text>
                            <Text>Parent Phone: {item.parent_phone}</Text>
                        </View>
                    );
                }}
            />
        </View>
    );
}

const pageStyles = StyleSheet.create({
    searchInput: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
    },
    filterLabel: {
        fontWeight: '600',
        marginBottom: 4,
    },
    pickerContainer: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        marginBottom: 16,
    },
    registrations: {
        marginTop: 6,
        marginBottom: 8,
    },
    registration: {
        paddingVertical: 6,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    badge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        marginTop: 6,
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

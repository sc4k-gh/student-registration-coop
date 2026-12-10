import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../auth/AuthProvider.js';
import appConfig from '../../app.json';

export default function SettingsPage() {
  const navigation = useNavigation();
  const { user, role, signOut } = useAuth();

  const handleLogout = async () => {
    const confirmed =
      Platform.OS === 'web'
        ? window.confirm('Are you sure you want to log out?')
        : await new Promise((resolve) => {
            Alert.alert(
              'Log out',
              'Are you sure you want to log out?',
              [
                {
                  text: 'Cancel',
                  style: 'cancel',
                  onPress: () => resolve(false),
                },
                {
                  text: 'Log out',
                  style: 'destructive',
                  onPress: () => resolve(true),
                },
              ],
            );
          });

    if (!confirmed) return;

    try {
      const { error } = await signOut();

      if (error) {
        if (Platform.OS === 'web') {
          window.alert(`Logout failed: ${error.message}`);
        } else {
          Alert.alert('Logout failed', error.message);
        }
        return;
      }

      navigation.getParent()?.navigate('Landing');
    } catch (error) {
      if (Platform.OS === 'web') {
        window.alert(`Logout failed: ${error.message}`);
      } else {
        Alert.alert('Logout failed', error.message);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Profile</Text>

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>
          {user?.email ?? 'Not available'}
        </Text>

        <Text style={styles.label}>Role</Text>
        <Text style={styles.value}>
          {role ?? 'Not available'}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>

        <Text style={styles.label}>App name</Text>
        <Text style={styles.value}>
          {appConfig.expo.name}
        </Text>

        <Text style={styles.label}>Version</Text>
        <Text style={styles.value}>
          {appConfig.expo.version}
        </Text>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.logoutButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  section: {
    padding: 16,
    marginBottom: 20,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    marginBottom: 16,
    color: '#222',
  },
  logoutButton: {
    backgroundColor: '#d32f2f',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonPressed: {
    opacity: 0.7,
  },
});
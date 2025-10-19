import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function HomeScreen({ navigation }) {
  const { logout } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to ArchidFlow</Text>
      <Text style={styles.subtitle}>Monitor and manage your IoT devices</Text>

      <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate('Devices')}>
        <Text style={styles.menuText}>View Devices</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate('Notifications')}>
        <Text style={styles.menuText}>Notifications</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate('Settings')}>
        <Text style={styles.menuText}>Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.menuButton, { backgroundColor: '#FF3B30' }]} onPress={logout}>
        <Text style={styles.menuText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 30 },
  menuButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    width: '70%',
    alignItems: 'center',
    marginBottom: 15,
  },
  menuText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

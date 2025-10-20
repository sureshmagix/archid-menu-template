import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import HeaderBar from '../components/shared/HeaderBar';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <HeaderBar title="Home" navigation={navigation} />

      <View style={styles.content}>
        <Text style={styles.title}>Welcome to ArchidFlow</Text>
        <Text style={styles.subtitle}>Monitor and manage your IoT devices here.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#666' },
});

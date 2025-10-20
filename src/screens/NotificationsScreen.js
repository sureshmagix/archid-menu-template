import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import HeaderBar from '../components/shared/HeaderBar';

export default function DevicesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <HeaderBar title="Devices" navigation={navigation} />

      <View style={styles.content}>
        <Text style={styles.title}>Notification Screen</Text>
        <Text style={styles.subtitle}>Your registered IoT devices will appear here.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 15, color: '#555' },
});

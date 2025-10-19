#!/bin/bash

# --------------------------------------------
# ArchidFlow Mobile Project Setup Script
# React Native v0.82 (Stack Only Navigation)
# --------------------------------------------

echo "🚀 Setting up ArchidFlow folder structure..."

# Create directories
mkdir -p src/{screens,context,navigation,services,utils,components/shared}
mkdir -p assets/{images,icons}

# Create base files
touch App.js
touch .env
touch README.md
touch .gitignore

# Navigation files
cat > src/navigation/StackNavigator.js << 'EOF'
import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import DevicesScreen from '../screens/DevicesScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { AuthContext } from '../context/AuthContext';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  const { user } = useContext(AuthContext);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : (
        <>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Devices" component={DevicesScreen} />
          <Stack.Screen name="Notifications" component={NotificationsScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
EOF

# Auth Context
cat > src/context/AuthContext.js << 'EOF'
import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (username, password) => {
    if (username === 'admin' && password === 'admin') {
      setUser({ username });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
EOF

# Screens
declare -A screens=(
  ["LoginScreen.js"]="Login Screen"
  ["HomeScreen.js"]="Home Screen"
  ["DevicesScreen.js"]="Devices Screen"
  ["NotificationsScreen.js"]="Notifications Screen"
  ["SettingsScreen.js"]="Settings Screen"
)

for file in "${!screens[@]}"; do
cat > src/screens/$file << EOF
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ${file%.js}({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>${screens[$file]}</Text>
      <Text style={styles.subtitle}>This is the ${screens[$file].,,}.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#666' },
});
EOF
done

# Services placeholders
cat > src/services/mqttService.js << 'EOF'
// MQTT Service Placeholder
export const connectToMQTT = () => {
  console.log('MQTT connection logic will go here.');
};
EOF

cat > src/services/apiService.js << 'EOF'
// API Service Placeholder
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://your-server-url.com',
});

export default api;
EOF

cat > src/services/realmService.js << 'EOF'
// Realm Database Service Placeholder
export const initRealm = () => {
  console.log('Realm initialization will go here.');
};
EOF

# Utils
cat > src/utils/constants.js << 'EOF'
export const APP_NAME = 'ArchidFlow';
export const VERSION = '1.0.0';
EOF

# App.js boilerplate
cat > App.js << 'EOF'
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './src/navigation/StackNavigator';
import { AuthProvider } from './src/context/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <StackNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}
EOF

# Gitignore
cat > .gitignore << 'EOF'
node_modules/
android/
ios/
build/
.env
*.log
EOF

echo "✅ ArchidFlow base project structure created successfully!"
echo "Next steps:"
echo "1. Run 'npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context'"
echo "2. Start development with 'npm start' or 'npx react-native run-android'"

import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

const MenuModal = ({ visible, onClose, navigation, onLogout }) => {
  if (!visible) return null;

  return React.createElement(
    Modal,
    { animationType: 'slide', transparent: true, visible: visible },
    React.createElement(
      View,
      { style: styles.overlay },
      React.createElement(
        View,
        { style: styles.menuContainer },
        [
          // Header
          React.createElement(
            View,
            { key: 'header', style: styles.header },
            [
              React.createElement(Text, { key: 'title', style: styles.menuTitle }, 'Menu'),
              React.createElement(
                TouchableOpacity,
                { key: 'close', onPress: onClose },
                React.createElement(Icon, { name: 'x', size: 26, color: '#333' })
              ),
            ]
          ),

          // Home
          React.createElement(
            TouchableOpacity,
            {
              key: 'home',
              style: styles.menuItem,
              onPress: function () {
                navigation.navigate('Home');
                onClose();
              },
            },
            [
              React.createElement(Icon, { key: 'homeIcon', name: 'home', size: 20, color: '#007AFF' }),
              React.createElement(Text, { key: 'homeText', style: styles.menuText }, 'Home'),
            ]
          ),

          // Devices
          React.createElement(
            TouchableOpacity,
            {
              key: 'devices',
              style: styles.menuItem,
              onPress: function () {
                navigation.navigate('Devices');
                onClose();
              },
            },
            [
              React.createElement(Icon, { key: 'cpuIcon', name: 'cpu', size: 20, color: '#007AFF' }),
              React.createElement(Text, { key: 'devicesText', style: styles.menuText }, 'Devices'),
            ]
          ),

          // Notifications
          React.createElement(
            TouchableOpacity,
            {
              key: 'notifications',
              style: styles.menuItem,
              onPress: function () {
                navigation.navigate('Notifications');
                onClose();
              },
            },
            [
              React.createElement(Icon, { key: 'bellIcon', name: 'bell', size: 20, color: '#007AFF' }),
              React.createElement(Text, { key: 'notificationsText', style: styles.menuText }, 'Notifications'),
            ]
          ),

          // Settings
          React.createElement(
            TouchableOpacity,
            {
              key: 'settings',
              style: styles.menuItem,
              onPress: function () {
                navigation.navigate('Settings');
                onClose();
              },
            },
            [
              React.createElement(Icon, { key: 'settingsIcon', name: 'settings', size: 20, color: '#007AFF' }),
              React.createElement(Text, { key: 'settingsText', style: styles.menuText }, 'Settings'),
            ]
          ),

          // Logout
          React.createElement(
            TouchableOpacity,
            {
              key: 'logout',
              style: [styles.menuItem, { marginTop: 20 }],
              onPress: function () {
                onLogout();
                onClose();
              },
            },
            [
              React.createElement(Icon, { key: 'logoutIcon', name: 'log-out', size: 20, color: '#FF3B30' }),
              React.createElement(
                Text,
                { key: 'logoutText', style: [styles.menuText, { color: '#FF3B30' }] },
                'Logout'
              ),
            ]
          ),
        ]
      )
    )
  );
};

export default MenuModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  menuContainer: {
    width: '70%',
    height: '100%',
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
  },
  menuText: {
    fontSize: 16,
    marginLeft: 10,
    color: '#333',
  },
});

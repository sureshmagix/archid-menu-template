import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import MenuModal from '../MenuModal';
import { AuthContext } from '../../context/AuthContext';

const HeaderBar = ({ title, navigation }) => {
  const { logout } = useContext(AuthContext);
  const [menuVisible, setMenuVisible] = useState(false);

  const handleMenuToggle = () => setMenuVisible(!menuVisible);
  const handleCloseMenu = () => setMenuVisible(false);

  return React.createElement(
    View,
    { style: styles.wrapper },
    [
      // HEADER BAR
      React.createElement(
        View,
        { key: 'header', style: styles.header },
        [
          React.createElement(
            TouchableOpacity,
            { key: 'menu', onPress: handleMenuToggle },
            React.createElement(Icon, { name: 'menu', size: 26, color: '#333' })
          ),
          React.createElement(
            Text,
            { key: 'title', style: styles.title },
            title
          ),
          React.createElement(View, { key: 'placeholder', style: { width: 26 } }),
        ]
      ),

      // MENU MODAL (only if visible)
      menuVisible
        ? React.createElement(MenuModal, {
            key: 'menuModal',
            visible: menuVisible,
            onClose: handleCloseMenu,
            navigation,
            onLogout: logout,
          })
        : null,
    ]
  );
};

export default HeaderBar;

const styles = StyleSheet.create({
  wrapper: {
    zIndex: 10,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
});

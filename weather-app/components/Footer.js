import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Footer = () => {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>Simple weather app using axios and async/await</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#bae6fd',
  },
  footerText: {
    color: '#0f172a',
    fontSize: 14,
  },
});

export default Footer;
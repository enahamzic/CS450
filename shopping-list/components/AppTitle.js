import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AppTitle = ({ totalItems }) => {
  return (
    <View>
      <Text style={styles.title}>Shopping List ({totalItems})</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    padding: 8,
    marginBottom: 20,
    width: 320,
    borderWidth: 1,
    textAlign: 'center'
  },
});

export default AppTitle;
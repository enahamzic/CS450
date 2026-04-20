import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const AddFriendForm = ({ onAddFriend, onClose }) => {
  const [name, setName] = useState('');

  const handleSubmit = () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      return;
    }

    const newId = Date.now();

    onAddFriend({
      id: newId,
      name: trimmedName,
      image: `https://i.pravatar.cc/48?u=${newId}`,
      balance: 0,
    });

    setName('');
    onClose();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Friend</Text>

      <TextInput
        style={styles.input}
        placeholder="Friend name"
        value={name}
        onChangeText={setName}
      />

      <View style={styles.buttonsRow}>
        <Pressable style={styles.primaryButton} onPress={handleSubmit}>
          <Text style={styles.primaryButtonText}>Add</Text>
        </Pressable>

        <Pressable style={styles.secondaryButton} onPress={onClose}>
          <Text style={styles.secondaryButtonText}>Cancel</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginTop: 14,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#0f172a',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: '#f8fafc',
  },
  buttonsRow: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 10,
  },
  primaryButton: {
    backgroundColor: '#0ea5e9',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#e2e8f0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  secondaryButtonText: {
    color: '#0f172a',
    fontWeight: '600',
  },
});

export default AddFriendForm;

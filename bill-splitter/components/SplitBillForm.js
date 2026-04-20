import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const SplitBillForm = ({ selectedFriend, onSplitBill, onCancel }) => {
  const [bill, setBill] = useState('');
  const [yourShare, setYourShare] = useState('');
  const [whoPays, setWhoPays] = useState('you');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    const billValue = Number(bill);
    const yourShareValue = Number(yourShare);

    if (!Number.isFinite(billValue) || billValue <= 0) {
      setError('Enter a valid total bill.');
      return;
    }

    if (!Number.isFinite(yourShareValue) || yourShareValue < 0) {
      setError('Enter a valid your share value.');
      return;
    }

    if (yourShareValue > billValue) {
      setError('Your share cannot be bigger than total bill.');
      return;
    }

    setError('');

    onSplitBill({
      friendId: selectedFriend.id,
      billValue,
      yourShareValue,
      whoIsPaying: whoPays,
    });

    setBill('');
    setYourShare('');
    setWhoPays('you');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Split bill with {selectedFriend.name}</Text>

      <TextInput
        style={styles.input}
        placeholder="Total bill"
        keyboardType="decimal-pad"
        value={bill}
        onChangeText={setBill}
      />

      <TextInput
        style={styles.input}
        placeholder="Your share"
        keyboardType="decimal-pad"
        value={yourShare}
        onChangeText={setYourShare}
      />

      <Text style={styles.payerLabel}>Who is paying?</Text>
      <View style={styles.payerButtonsRow}>
        <Pressable
          style={[styles.payerButton, whoPays === 'you' && styles.payerButtonSelected]}
          onPress={() => setWhoPays('you')}
        >
          <Text style={styles.payerButtonText}>You</Text>
        </Pressable>

        <Pressable
          style={[styles.payerButton, whoPays === 'friend' && styles.payerButtonSelected]}
          onPress={() => setWhoPays('friend')}
        >
          <Text style={styles.payerButtonText}>{selectedFriend.name}</Text>
        </Pressable>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.bottomButtonsRow}>
        <Pressable style={styles.primaryButton} onPress={handleSubmit}>
          <Text style={styles.primaryButtonText}>Split Bill</Text>
        </Pressable>

        <Pressable style={styles.secondaryButton} onPress={onCancel}>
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
    marginBottom: 10,
    backgroundColor: '#f8fafc',
  },
  payerLabel: {
    color: '#334155',
    fontWeight: '600',
    marginBottom: 8,
  },
  payerButtonsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  payerButton: {
    flex: 1,
    backgroundColor: '#e2e8f0',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  payerButtonSelected: {
    backgroundColor: '#0ea5e9',
  },
  payerButtonText: {
    color: '#0f172a',
    fontWeight: '700',
  },
  error: {
    color: '#b91c1c',
    marginBottom: 8,
  },
  bottomButtonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  primaryButton: {
    backgroundColor: '#0ea5e9',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#e2e8f0',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  secondaryButtonText: {
    color: '#0f172a',
    fontWeight: '600',
  },
});

export default SplitBillForm;

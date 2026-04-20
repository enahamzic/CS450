import React from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';

const getBalanceText = (balance, name) => {
  if (balance > 0) {
    return `${name} owes you $${Math.abs(balance)}`;
  }

  if (balance < 0) {
    return `You owe ${name} $${Math.abs(balance)}`;
  }

  return `You and ${name} are even`;
};

const getBalanceStyle = balance => {
  if (balance > 0) {
    return styles.balancePositive;
  }

  if (balance < 0) {
    return styles.balanceNegative;
  }

  return styles.balanceEven;
};

const FriendItem = ({ friend, isSelected, onSelect }) => (
  <View style={[styles.friendRow, isSelected && styles.friendRowSelected]}>
    <Image source={{ uri: friend.image }} style={styles.avatar} />

    <View style={styles.friendInfo}>
      <Text style={styles.name}>{friend.name}</Text>
      <Text style={[styles.balanceText, getBalanceStyle(friend.balance)]}>
        {getBalanceText(friend.balance, friend.name)}
      </Text>
    </View>

    <Pressable style={styles.selectButton} onPress={() => onSelect(friend.id)}>
      <Text style={styles.selectButtonText}>{isSelected ? 'Close' : 'Select'}</Text>
    </Pressable>
  </View>
);

const FriendList = ({ friends, selectedFriendId, onSelectFriend }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Friends</Text>
      <FlatList
        data={friends}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <FriendItem
            friend={item}
            isSelected={item.id === selectedFriendId}
            onSelect={onSelectFriend}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
    color: '#0f172a',
  },
  friendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 10,
  },
  friendRowSelected: {
    backgroundColor: '#f1f5f9',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  friendInfo: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  balanceText: {
    fontSize: 14,
  },
  balancePositive: {
    color: '#166534',
  },
  balanceNegative: {
    color: '#b91c1c',
  },
  balanceEven: {
    color: '#475569',
  },
  selectButton: {
    backgroundColor: '#0ea5e9',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  selectButtonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  separator: {
    height: 8,
  },
});

export default FriendList;

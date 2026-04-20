import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';

const ShoppingList = ({ items, onToggleItem, onRemoveItem }) => {
  return (
    <View style={styles.listContainer}>
      <Text style={styles.tip}>Check items when done, remove anytime</Text>
      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Pressable
              style={styles.checkboxButton}
              onPress={() => onToggleItem(item.id)}
            >
              <Text style={styles.checkboxText}>{item.done ? '☑' : '☐'}</Text>
            </Pressable>

            <Text style={[styles.item, item.done && styles.itemDone]}>{item.name}</Text>

            <Pressable
              style={styles.removeButton}
              onPress={() => onRemoveItem(item.id)}
            >
              <Text style={styles.removeText}>Remove</Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No items yet.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    width: 320,
    borderWidth: 1,
    padding: 8,
    marginBottom: 20,
    minHeight: 180,
  },
  tip: {
    color: '#6b6b6b',
    marginBottom: 8,
    fontSize: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingVertical: 6,
  },
  checkboxButton: {
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  checkboxText: {
    fontSize: 20,
  },
  item: {
    flex: 1,
    fontSize: 16,
    marginLeft: 8,
  },
  itemDone: {
    textDecorationLine: 'line-through',
    color: '#808080',
  },
  removeButton: {
    backgroundColor: '#ffe6e6',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  removeText: {
    color: '#a10000',
    fontWeight: '600',
    fontSize: 12,
  },
  empty: {
    color: '#6b6b6b',
  },
});

export default ShoppingList;
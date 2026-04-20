import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { useState } from 'react';
import { AppTitle, InputForm, ShoppingList } from './components';

export default function App() {
  const [items, setItems] = useState([]);

  const handleAddItem = item => {
    const trimmedItem = item.trim();

    if (!trimmedItem) {
      return;
    }

    setItems(currentItems => [
      ...currentItems,
      { id: Date.now().toString(), name: trimmedItem, done: false },
    ]);
  };

  const handleToggleItem = itemId => {
    setItems(currentItems =>
      currentItems.map(item =>
        item.id === itemId ? { ...item, done: !item.done } : item
      )
    );
  };

  const handleRemoveItem = itemId => {
    setItems(currentItems => currentItems.filter(item => item.id !== itemId));
  };

  return (
    <View style={styles.container}>
      <AppTitle totalItems={items.length} />
      <InputForm onAddItem={handleAddItem} />
      <ShoppingList
        items={items}
        onToggleItem={handleToggleItem}
        onRemoveItem={handleRemoveItem}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 50,
  },
});

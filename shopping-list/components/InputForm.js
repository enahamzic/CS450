import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button } from 'react-native';

const InputForm = ({ onAddItem }) => {

    const [item, setItem] = useState("");

    const handleChange = text => setItem(text);

    const addItem = () => {
        onAddItem(item);
        setItem("");
    };


  return (
    <View style={styles.itemForm}>
      <TextInput 
      style={styles.itemText}
      placeholder="new item"
      onChangeText={handleChange}
      value={item}
    />
    <Button
      title="Add Item"
      onPress={addItem}
    />
    </View>
  );
};

const styles = StyleSheet.create({
  itemForm: {
    width: 320,
    borderWidth: 1,
    padding: 8,
    marginBottom: 20,
  },
  itemText: {
    borderWidth: 1,
    borderColor: '#d3d3d3',
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
    borderRadius: 4,
  },
});

export default InputForm;
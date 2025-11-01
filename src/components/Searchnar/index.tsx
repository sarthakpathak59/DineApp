import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  GestureResponderEvent,
} from 'react-native';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSearch: (event: GestureResponderEvent) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChangeText, onSearch }) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search for a dish"
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
      />

      <TouchableOpacity onPress={onSearch} style={styles.iconButton}>
        {/* Simple icon alternative */}
        {/* You can replace this with a unicode search symbol or emoji if you want */}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginHorizontal: 15,
    marginVertical: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#000',
    paddingVertical: 6,
  },
  iconButton: {
    padding: 6,
  },
});

export default SearchBar;

import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet, ImageSourcePropType } from 'react-native';

interface Category {
  name: string;
  image: ImageSourcePropType;
}

const categories: Category[] = [
  { name: 'Croissant', image: require('../../assets/images/foodimg.webp') },
  { name: 'House Of Delish', image: require('../../assets/images/foodimg.webp') },
  { name: 'Breads', image: require('../../assets/images/foodimg.webp') },
  { name: 'Bakes', image: require('../../assets/images/foodimg.webp') },
  { name: 'Coffee', image: require('../../assets/images/foodimg.webp') },
  { name: 'Teas', image: require('../../assets/images/foodimg.webp') },
  { name: 'Brews', image: require('../../assets/images/foodimg.webp') },
  { name: 'Milks', image: require('../../assets/images/foodimg.webp') },
];

interface CategoryListProps {
  onSelectCategory: (categoryName: string) => void;
}

const CategoryList: React.FC<CategoryListProps> = ({ onSelectCategory }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map((cat, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => onSelectCategory(cat.name)}
        >
          <Image source={cat.image} style={styles.image} resizeMode="cover" />
          <Text style={styles.name}>{cat.name}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    marginTop: 10,
  },
  card: {
    width: 90,
    alignItems: 'center',
    marginRight: 12,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  name: {
    fontSize: 13,
    color: '#000',
    textAlign: 'center',
    marginTop: 6,
  },
});

export default CategoryList;

import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import CategoryFilter from './CategoryFilter.tsx';
import CategoryList from './CategoryList.tsx';

const CategorySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <CategoryFilter
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />
      <CategoryList onSelectCategory={setSelectedCategory} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingBottom: 10,
  },
});

export default CategorySection;

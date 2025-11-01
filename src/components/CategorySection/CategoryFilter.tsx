import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import FilterIcon from '../../assets/svgicon/FilterIcon';

type FilterType = 'dot' | 'tag';

interface Filter {
  label: string;
  color: string;
  type: FilterType;
}

const filters: Filter[] = [
  { label: 'Veg', color: '#2ecc71', type: 'dot' },
  { label: 'Non Veg', color: '#e74c3c', type: 'dot' },
  { label: 'Best Seller', color: '#000000', type: 'tag' },
  { label: 'Egg', color: '#f1c40f', type: 'tag' },
];

interface CategoryFilterProps {
  activeFilter: string | null;
  setActiveFilter: (filter: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ activeFilter, setActiveFilter }) => {
  return (
    <View style={styles.mainContainer}>
      <TouchableOpacity style={styles.iconButton}>
        <FilterIcon />
      </TouchableOpacity>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {filters.map((filter, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.filterButton,
              activeFilter === filter.label && styles.activeButton,
            ]}
            onPress={() => setActiveFilter(filter.label)}
          >
            {filter.type === 'dot' && (
              <View style={[styles.dotBox, { borderColor: filter.color }]}>
                <View style={[styles.dot, { backgroundColor: filter.color }]} />
              </View>
            )}
            {filter.type === 'tag' && (
              <View style={[styles.tagBox, { borderColor: filter.color }]}>
                <Text style={[styles.tagText, { color: filter.color }]}>
                  {filter.label}
                </Text>
              </View>
            )}
            {filter.type === 'dot' && (
              <Text style={styles.filterText}>{filter.label}</Text>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginTop: 10,
  },
  iconButton: {
    marginRight: 8,
  },
  container: {
    flexDirection: 'row',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    elevation: 2,
  },
  activeButton: {
    borderColor: '#d90429',
    backgroundColor: '#fff5f5',
  },
  filterText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 5,
  },
  dotBox: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  tagBox: {
    borderWidth: 1,
    borderRadius: 5,
    paddingVertical: 2,
    paddingHorizontal: 6,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
  },
});

export default CategoryFilter;

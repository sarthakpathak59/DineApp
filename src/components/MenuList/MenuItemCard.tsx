import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ImageSourcePropType,
} from 'react-native';

interface MenuItemCardProps {
  image: ImageSourcePropType;
  name: string;
  category: string;
  description: string;
  price: number;
  rating: number;
  tags?: string[];
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({
  image,
  name,
  category,
  description,
  price,
  rating,
  tags = [],
}) => {
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={styles.star}>
          {i <= rating ? '★' : '☆'}
        </Text>
      );
    }
    return stars;
  };

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <Image source={image} style={styles.image} resizeMode="cover" />
        <Text style={styles.description}>{description}</Text>
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.tagsContainer}>
          {tags.includes('Veg') && (
            <View style={[styles.dotBox, { borderColor: '#008000' }]}>
              <View style={[styles.dot, { backgroundColor: '#008000' }]} />
            </View>
          )}
          {tags.includes('Non Veg') && (
            <View style={[styles.dotBox, { borderColor: '#c1121f' }]}>
              <View style={[styles.dot, { backgroundColor: '#c1121f' }]} />
            </View>
          )}
          {tags.includes('Egg') && (
            <View style={[styles.tagBox, { borderColor: '#f9a826' }]}>
              <Text style={[styles.tagText, { color: '#f9a826' }]}>Egg</Text>
            </View>
          )}
          {tags.includes('Best Seller') && (
            <View style={styles.bestSellerBox}>
              <Text style={styles.bestSellerText}>Best Seller</Text>
            </View>
          )}
        </View>

        <Text style={styles.name}>{name}</Text>
        <Text style={styles.category}>{category}</Text>
        <View style={styles.ratingContainer}>{renderStars(rating)}</View>

        <View style={styles.bottomRow}>
          <TouchableOpacity style={styles.addSection}>
            <Text style={styles.price}>Rs {price.toFixed(2)}</Text>
            <View style={styles.addButton}>
              <Text style={styles.addButtonText}>Add</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 0.5,
    borderColor: '#ddd',
  },
  leftSection: {
    alignItems: 'center',
    width: 100,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 8,
  },
  description: {
    fontSize: 11,
    color: '#000000',
    marginTop: 16,
    textAlign: 'center',
    width: '100%',
  },
  detailsContainer: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'space-between',
  },
  tagsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 4,
  },
  dotBox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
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
    marginRight: 5,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
  },
  bestSellerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9a826',
    borderRadius: 5,
    paddingVertical: 2,
    paddingHorizontal: 6,
  },
  bestSellerText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
    marginTop: 5,
  },
  category: {
    fontSize: 13,
    color: '#666',
  },
  ratingContainer: {
    flexDirection: 'row',
    marginVertical: 4,
  },
  star: {
    fontSize: 16,
    color: '#f9a826',
    marginRight: 2,
  },
  bottomRow: {
    alignItems: 'flex-end',
    marginTop: 6,
  },
  addSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
  },
  addButton: {
    backgroundColor: '#d90429',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default MenuItemCard;

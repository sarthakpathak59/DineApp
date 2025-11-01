import React from 'react';
import { ScrollView, ImageSourcePropType } from 'react-native';
import MenuItemCard from './MenuItemCard';

// const croissantImg = require('../../../assets/images/foodimg.webp');
const croissantImg = require('../../assets/images/foodimg.webp');

interface MenuItem {
  image: ImageSourcePropType;
  name: string;
  category: string;
  description: string;
  price: number;
  rating: number;
  tags: string[];
}

const MenuList: React.FC = () => {
  const items: MenuItem[] = [
    {
      image: croissantImg,
      name: 'Croissant',
      category: 'Croissant',
      description: 'Product Description',
      price: 195,
      rating: 4,
      tags: ['Egg', 'Best Seller', 'Veg'],
    },
    {
      image: croissantImg,
      name: 'Eggless Croissant',
      category: 'Croissant',
      description: 'Product Description',
      price: 195,
      rating: 4,
      tags: ['Best Seller', 'Veg'],
    },
    {
      image: croissantImg,
      name: 'Almond Croissant 2.0',
      category: 'Croissant',
      description: 'Product Description',
      price: 275,
      rating: 0,
      tags: ['Egg', 'Best Seller', 'Veg'],
    },
  ];

  return (
    <ScrollView
      style={{ backgroundColor: '#fff' }}
      showsVerticalScrollIndicator={false}
    >
      {items.map((item, i) => (
        <MenuItemCard key={i} {...item} />
      ))}
    </ScrollView>
  );
};

export default MenuList;

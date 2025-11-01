import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import LocationIcon from '../../assets/svgicon/LocationIcon';

const offers = [
  { id: 1, text: 'Free Dessert above Rs 1000' },
  { id: 2, text: 'Flat Rs 80 OFF — Use Code: TRYNEWBIT' },
  { id: 3, text: 'Get Rs 50 Cashback on First Order' },
  { id: 4, text: 'Enjoy 20% OFF on Breads & Cakes' },
];

const logo = require('../../assets/images/logoDou.jpeg');

const HeaderBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      // Fade-out → change → fade-in
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();

      setCurrentIndex((prev) => (prev + 1) % offers.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [fadeAnim]);

  return (
    <>
      <View style={styles.topBanner}>
        <Animated.Text style={[styles.topBannerText, { opacity: fadeAnim }]}>
          {offers[currentIndex].text}
        </Animated.Text>
      </View>

      <View style={styles.headerContainer}>
        <TouchableOpacity style={styles.menuButton}>
          <Text style={{ fontSize: 20, color: '#fff' }}>☰</Text>
        </TouchableOpacity>

        <Image
          source={logo}
          style={styles.logo}
          resizeMode="contain"
        />

        <TouchableOpacity>
          <LocationIcon width={28} height={28} color="#d90429" />
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  topBanner: {
    backgroundColor: '#d90429',
    paddingVertical: 6,
  },
  topBannerText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 14,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  menuButton: {
    backgroundColor: 'red',
    borderRadius: 25,
    padding: 8,
  },
  logo: {
    width: 170,
    height: 70,
  },
});

export default HeaderBanner;

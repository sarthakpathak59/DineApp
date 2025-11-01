import React, { useEffect, useRef, useState, useCallback, memo } from 'react';
import {
  View,
  Image,
  FlatList,
  StyleSheet,
  Text,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

const { width: screenWidth } = Dimensions.get('window');

const bannerData = [
  {
    id: 1,
    title: 'Get',
    amount: '₹50',
    subtitle: 'Cashback',
    description: 'On Recharge Via Nifipayment',
    image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop',
  },
  {
    id: 2,
    title: 'Earn',
    amount: '₹100',
    subtitle: 'Reward',
    description: 'On First Mobile Recharge',
    image: 'https://images.pexels.com/photos/3771115/pexels-photo-3771115.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop',
  },
  {
    id: 3,
    title: 'Save',
    amount: '₹75',
    subtitle: 'Instant',
    description: 'On DTH & Bill Payments',
    image: 'https://images.pexels.com/photos/3783471/pexels-photo-3783471.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop',
  },
];

// Radiating Background (memoized to avoid unnecessary re-renders)
const RadiatingBackground = memo(() => (
  <View style={styles.radiatingContainer}>
    {[...Array(16)].map((_, index) => (
      <View
        key={index}
        style={[
          styles.ray,
          {
            transform: [{ rotate: `${index * 22.5}deg` }],
            backgroundColor: index % 2 === 0 ? '#FFA500' : '#FFD700',
          },
        ]}
      />
    ))}
  </View>
));

// Banner Item (memoized)
const BannerItem = memo(({ item }: { item: typeof bannerData[0] }) => (
  <View style={styles.banner}>
    <RadiatingBackground />
    <View style={styles.contentContainer}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.personImage}
          resizeMode="cover"
        />
      </View>
      <View style={styles.textContainer}>
        <View style={styles.promoCard}>
          <Text style={styles.getText}>{item.title}</Text>
          <Text style={styles.amountText}>{item.amount}</Text>
          <Text style={styles.cashbackText}>{item.subtitle}</Text>
          <Text style={styles.descriptionText}>{item.description}</Text>
        </View>
      </View>
    </View>
  </View>
));

const BannerCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const bannerWidth = responsiveWidth(89);
  const spacing = responsiveWidth(5);
  const totalItemWidth = bannerWidth + spacing;

  // Auto-scroll logic
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prevIndex => {
        const nextIndex = (prevIndex + 1) % bannerData.length;
        flatListRef.current?.scrollToOffset({
          offset: totalItemWidth * nextIndex,
          animated: true,
        });
        return nextIndex;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [totalItemWidth]);

  const onScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = Math.round(e.nativeEvent.contentOffset.x / totalItemWidth);
      setActiveIndex(index);
    },
    [totalItemWidth]
  );

  return (
    <View style={styles.wrapper}>
      <FlatList
        ref={flatListRef}
        data={bannerData}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={totalItemWidth}
        decelerationRate="fast"
        bounces={false}
        renderItem={({ item }) => (
          <View style={{ width: bannerWidth, marginRight: spacing }}>
            <BannerItem item={item} />
          </View>
        )}
        onMomentumScrollEnd={onScrollEnd}
        contentContainerStyle={{
          paddingHorizontal: (screenWidth - bannerWidth) / 2,
        }}
      />

    </View>
  );
};

export default BannerCarousel;
const styles = StyleSheet.create({
  wrapper: {
    marginTop: responsiveHeight(2),
    paddingBottom: responsiveHeight(2),
  },
  banner: {
    height: responsiveHeight(20),
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#FFD700',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  radiatingContainer: {
    position: 'absolute',
    top: -100,
    left: -100,
    right: -100,
    bottom: -100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ray: {
    position: 'absolute',
    width: responsiveWidth(150),
    height: responsiveHeight(2),
    opacity: 0.4,
    borderRadius: responsiveHeight(1),
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(2),
  },
  // Increased image size
  imageContainer: {
    flex: 0.55,
    alignItems: 'center',
    justifyContent: 'center',
  },
  personImage: {
    width: responsiveWidth(26),       // increased from 20
    height: responsiveHeight(17),     // increased from 15
    borderRadius: 14,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },
  textContainer: {
    flex: 0.45,
    alignItems: 'flex-end',
    paddingLeft: responsiveWidth(2),
  },
  promoCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(1.5),
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#2563EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  getText: {
    fontSize: responsiveWidth(4),
    color: '#2563EB',
    fontWeight: '600',
    textAlign: 'center',
  },
  amountText: {
    fontSize: responsiveWidth(8),
    color: '#2563EB',
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: responsiveHeight(4),
  },
  cashbackText: {
    fontSize: responsiveWidth(4.5),
    color: '#2563EB',
    fontWeight: '700',
    textAlign: 'center',
  },
  descriptionText: {
    fontSize: responsiveWidth(3),
    color: '#1E40AF',
    fontWeight: '500',
    textAlign: 'center',
    marginTop: responsiveHeight(0.5),
    lineHeight: responsiveHeight(1.8),
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: responsiveHeight(1.5),
  },
  dot: {
    width: responsiveWidth(2.5),
    height: responsiveWidth(2.5),
    borderRadius: responsiveWidth(1.25),
    marginHorizontal: responsiveWidth(1),
  },
  activeDot: {
    backgroundColor: '#2563EB',
  },
  inactiveDot: {
    backgroundColor: '#A5B4FC',
  },
});

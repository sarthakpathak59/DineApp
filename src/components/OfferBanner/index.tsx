import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import OfferCard from './OfferCard';
import { offers } from './offers';

interface Offer {
  id: string | number;
  title: string;
  code: string;
  description: string;
}

const OfferCardList: React.FC = () => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {offers.map((offer: Offer) => (
          <OfferCard
            key={offer.id}
            title={offer.title}
            code={offer.code}
            description={offer.description}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  scrollContent: {
    paddingHorizontal: 10,
  },
});

export default OfferCardList;

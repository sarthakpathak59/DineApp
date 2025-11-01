import React from 'react';
import { View, Text, Image, StyleSheet, ImageSourcePropType } from 'react-native';

interface OfferCardProps {
  title: string;
  code: string;
  image?: ImageSourcePropType; // optional if you want to pass custom image later
}

const OfferCard: React.FC<OfferCardProps> = ({ title, code, image }) => (
  <View style={styles.card}>
    <View style={styles.redBarLeft} />

    <View style={styles.imageContainer}>
      <Image
        source={image || require('../../assets/images/flat.png')}
        style={styles.image}
        resizeMode="contain"
      />
    </View>

    <View style={styles.textContainer}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.codeRow}>
        <Text style={styles.useCodeText}>Use Code:</Text>
        <View style={styles.codeBorder}>
          <Text style={styles.codeText}>{code}</Text>
        </View>
      </View>
    </View>

    <View style={styles.redBar} />
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginRight: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
    width: 320,
    height: 95,
    overflow: 'hidden',
  },
  redBarLeft: {
    width: 5,
    backgroundColor: '#d90429',
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    height: '100%',
  },
  imageContainer: {
    backgroundColor: '#d90429',
    padding: 5,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 15,
  },
  image: {
    width: 45,
    height: 45,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginBottom: 6,
  },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  useCodeText: {
    fontSize: 13,
    color: '#444',
    marginRight: 6,
  },
  codeBorder: {
    borderColor: '#d90429',
    borderWidth: 1.2,
    borderRadius: 6,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  codeText: {
    color: '#d90429',
    fontWeight: '700',
    fontSize: 13,
  },
  redBar: {
    width: 0, // placeholder for symmetry
  },
});

export default OfferCard;

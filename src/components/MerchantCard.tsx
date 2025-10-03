import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Merchant } from '../domain/Merchant.ts';

export type MerchantCardProps = {
  item: Merchant;
};

export function MerchantCard({ item }: MerchantCardProps) {
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const stars = '★'.repeat(fullStars).padEnd(5, '☆');
    return (
      <Text style={styles.ratingText}>
        {stars} <Text style={styles.ratingNumber}>{rating.toFixed(1)}</Text>
      </Text>
    );
  };

  const renderTag = (tag: string) => (
    <View key={tag} style={styles.tag}>
      <Text style={styles.tagText}>{tag}</Text>
    </View>
  );

  return (
    <View style={styles.card}>
      <Image source={{ uri: item.imageUrl }} style={styles.cardImage} resizeMode="cover" />
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <View style={styles.ratingRow}>{renderStars(item.rating)}</View>
        <View style={styles.tagsRow}>{item.tags.map(renderTag)}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    borderColor: '#E5E7EB',
    borderWidth: StyleSheet.hairlineWidth,
  },
  cardImage: {
    width: '100%',
    height: 160,
    backgroundColor: '#F3F4F6',
  },
  cardBody: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  ratingRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    color: '#F59E0B',
    fontSize: 14,
    letterSpacing: 1,
  },
  ratingNumber: {
    color: '#6B7280',
    fontWeight: '600',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  tag: {
    backgroundColor: '#F3F4F6',
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginRight: 8,
    marginTop: 6,
  },
  tagText: {
    fontSize: 12,
    color: '#4B5563',
  },
});

export default MerchantCard;

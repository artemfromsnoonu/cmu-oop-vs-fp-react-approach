import { getAllTags, filterMerchantsByTags, Merchant } from '../src/domain/Merchant.ts';

const sampleMerchants: readonly Merchant[] = [
  { id: 1, name: 'A', rating: 4.0, tags: ['Pizza', 'Italian'], imageUrl: '' },
  { id: 2, name: 'B', rating: 3.5, tags: ['Coffee', 'Bakery'], imageUrl: '' },
  { id: 3, name: 'C', rating: 5.0, tags: ['Italian', 'Pasta'], imageUrl: '' },
];

describe('domain/Merchant', () => {
  describe('getAllTags', () => {
    it('returns unique, sorted tags', () => {
      const tags = getAllTags(sampleMerchants);
      // Expected unique set: ['Bakery', 'Coffee', 'Italian', 'Pasta', 'Pizza']
      expect(tags).toEqual(['Bakery', 'Coffee', 'Italian', 'Pasta', 'Pizza']);
    });

    it('returns empty array for empty input', () => {
      expect(getAllTags([])).toEqual([]);
    });
  });

  describe('filterMerchantsByTags', () => {
    it('returns a new array copy when no tags selected', () => {
      const result = filterMerchantsByTags(sampleMerchants, []);
      expect(result).not.toBe(sampleMerchants); // new array instance
      // same elements in the same order
      expect(result).toEqual(sampleMerchants);
      // elements are the same references
      result.forEach((m, i) => expect(m).toBe(sampleMerchants[i]));
    });

    it('filters by single tag', () => {
      const italian = filterMerchantsByTags(sampleMerchants, ['Italian']);
      expect(italian.map(m => m.id)).toEqual([1, 3]);
    });

    it('filters by multiple tags (union semantics)', () => {
      const union = filterMerchantsByTags(sampleMerchants, ['Bakery', 'Pizza']);
      // id 1 has Pizza, id 2 has Bakery
      expect(union.map(m => m.id).sort((a,b) => a-b)).toEqual([1, 2]);
    });

    it('returns empty array when no merchants match', () => {
      const res = filterMerchantsByTags(sampleMerchants, ['Sushi']);
      expect(res).toEqual([]);
    });
  });
});

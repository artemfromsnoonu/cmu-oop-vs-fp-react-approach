export type Merchant = {
  id: number;
  name: string;
  rating: number;
  tags: string[];
  imageUrl: string;
};

export const mockMerchants: Merchant[] = [
  {
    id: 1,
    name: 'Sunrise Cafe',
    rating: 4.6,
    tags: ['Breakfast', 'Coffee', 'Bakery'],
    imageUrl: 'https://picsum.photos/seed/sunrise/800/500',
  },
  {
    id: 2,
    name: "Mario's Pizzeria",
    rating: 4.2,
    tags: ['Pizza', 'Italian', 'Family'],
    imageUrl: 'https://picsum.photos/seed/cat/800/500',
  },
  {
    id: 3,
    name: 'Green Bowl',
    rating: 4.9,
    tags: ['Healthy', 'Vegan', 'Salads'],
    imageUrl: 'https://picsum.photos/seed/greenbowl/800/500',
  },
  {
    id: 4,
    name: "Mario's Pizzeria",
    rating: 4.2,
    tags: ['Pizza', 'Italian', 'Family'],
    imageUrl: 'https://picsum.photos/seed/cat/800/500',
  },
  {
    id: 5,
    name: 'Green Bowl',
    rating: 4.9,
    tags: ['Healthy', 'Vegan', 'Salads'],
    imageUrl: 'https://picsum.photos/seed/greenbowl/800/500',
  },
];

export function getAllTags(items: readonly Merchant[]): string[] {
  const set = new Set<string>();
  items.forEach(m => m.tags.forEach(t => set.add(t)));
  return Array.from(set).sort();
}

export function filterMerchantsByTags(
  items: readonly Merchant[],
  selectedTags: readonly string[] = [],
): Merchant[] {
  if (selectedTags.length === 0) return items.slice(); // new array, same elements to follow functional programming principles

  const wanted = new Set(selectedTags);
  return items.filter(m => m.tags.some(t => wanted.has(t)));
}

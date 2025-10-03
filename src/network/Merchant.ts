import { Merchant } from '../domain/Merchant.ts';

const MERCHANTS_URL =
  'https://admin.snoonu.com/api/v5/merchants?category_id=62&has_drivethru=false&has_takeaway=false&include_sliders=true&is_favorite_merchant=false&is_free_delivery=false&is_subcategory=false&is_top_rated=false&page=1&price_range=0&slider_page_size=5&sort_by=recommended_desc';

export async function fetchMerchants(): Promise<Merchant[]> {
  // Url params, language, and CMU location are hardcoded as an example
  // For prod environments real data should be used
  const res = await fetch(MERCHANTS_URL, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      language: 'en',
      latitude: '25.316422',
      longitude: '51.4401857',
    },
  });

  if (!res.ok) {
    throw new Error(`Network error: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  const merchantsArray: any[] = data.merchant_data;

  return merchantsArray.map(mapToMerchant).filter(Boolean) as Merchant[];
}

function mapToMerchant(item: any): Merchant | null {
  if (
    item == null ||
    item.id == null ||
    item.name == null ||
    item.image_url == null ||
    item.tag == null ||
    !Array.isArray(item.tag)
  ) {
    // For prod environments we can add logging here
    return null;
  }

  const defaultRating = 0;

  return {
    id: item.id,
    name: item.name,
    rating: Number(item.rating || defaultRating),
    tags: item.tag,
    imageUrl: item.image_url,
  } as Merchant;
}

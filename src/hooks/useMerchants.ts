import React from 'react';
import { Merchant, getAllTags, filterMerchantsByTags } from '../domain/Merchant.ts';
import { fetchMerchants } from '../network/Merchant.ts';

export type UseMerchantsResult = {
  merchants: Merchant[];
  loading: boolean;
  error: string | null;
  selectedTags: string[];
  allTags: string[];
  filteredMerchants: Merchant[];
  toggleTag: (tag: string) => void;
  clearAll: () => void;
  setSelectedTags: React.Dispatch<React.SetStateAction<string[]>>;
};

export function useMerchants(): UseMerchantsResult {
  const [selectedTags, setSelectedTags] = React.useState<string[]>([]);
  const [merchants, setMerchants] = React.useState<Merchant[]>([]);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    fetchMerchants()
      .then(list => {
        if (mounted && Array.isArray(list) && list.length > 0) {
          setMerchants(list);
        }
      })
      .catch(e => {
        if (mounted) {
          setError(e?.message || 'Failed to load merchants');
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const allTags = React.useMemo(() => getAllTags(merchants), [merchants]);

  const filteredMerchants = React.useMemo(() => {
    return filterMerchantsByTags(merchants, selectedTags);
  }, [merchants, selectedTags]);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag],
    );
  };

  const clearAll = () => setSelectedTags([]);

  return {
    merchants,
    loading,
    error,
    selectedTags,
    allTags,
    filteredMerchants,
    toggleTag,
    clearAll,
    setSelectedTags,
  };
}

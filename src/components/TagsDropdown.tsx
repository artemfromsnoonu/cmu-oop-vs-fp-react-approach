import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export type TagsDropdownProps = {
  insetTop: number;
  dropdownOpen: boolean;
  setDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedTags: string[];
  allTags: string[];
  toggleTag: (tag: string) => void;
  clearAll: () => void;
  setSelectedTags: React.Dispatch<React.SetStateAction<string[]>>;
};

export function TagsDropdown({
  insetTop,
  dropdownOpen,
  setDropdownOpen,
  selectedTags,
  allTags,
  toggleTag,
  clearAll,
  setSelectedTags,
}: TagsDropdownProps) {
  const selectedPreview = selectedTags.slice(0, 3);
  const moreCount = selectedTags.length - selectedPreview.length;

  return (
    <View style={[styles.dropdownContainer, { paddingTop: insetTop }]}>
      <View style={styles.dropdownHeaderBar}>
        <Text style={styles.dropdownTitle}>Filter by tags</Text>
        <Text style={styles.dropdownCount}>
          {selectedTags.length > 0 ? `${selectedTags.length} selected` : 'Any'}
        </Text>
      </View>

      <View style={styles.selectedChipsRow}>
        {selectedPreview.map(tag => (
          <View key={tag} style={styles.selectedChip}>
            <Text style={styles.selectedChipText}>{tag}</Text>
          </View>
        ))}
        {moreCount > 0 && (
          <View style={styles.selectedChip}>
            <Text style={styles.selectedChipText}>+{moreCount}</Text>
          </View>
        )}
      </View>

      <Text style={styles.dropdownToggle} onPress={() => setDropdownOpen(o => !o)}>
        {dropdownOpen ? 'Hide options ▲' : 'Show options ▼'}
      </Text>

      {dropdownOpen && (
        <View style={styles.dropdownPanel}>
          <ScrollView style={styles.optionsScroll}>
            {allTags.map(tag => {
              const checked = selectedTags.includes(tag);
              return (
                <View key={tag} style={styles.optionRow}>
                  <Text
                    onPress={() => toggleTag(tag)}
                    style={[styles.checkbox, checked && styles.checkboxSelected]}
                  >
                    {checked ? '✓' : ''}
                  </Text>
                  <Text style={styles.optionLabel} onPress={() => toggleTag(tag)}>
                    {tag}
                  </Text>
                </View>
              );
            })}
          </ScrollView>

          <View style={styles.actionsRow}>
            <Text style={styles.actionButton} onPress={() => setSelectedTags(allTags)}>
              Select all
            </Text>
            <Text style={styles.actionButton} onPress={clearAll}>
              Clear
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  dropdownContainer: {
    backgroundColor: '#F5F7FB',
    paddingHorizontal: 16,
    paddingBottom: 8,
    borderBottomColor: '#E5E7EB',
    borderBottomWidth: StyleSheet.hairlineWidth,
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  dropdownHeaderBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
  },
  dropdownTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  dropdownCount: {
    fontSize: 12,
    color: '#6B7280',
  },
  selectedChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  selectedChip: {
    backgroundColor: '#EDE9FE',
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginRight: 8,
    marginTop: 6,
  },
  selectedChipText: {
    fontSize: 12,
    color: '#6D28D9',
    fontWeight: '500',
  },
  dropdownToggle: {
    marginTop: 8,
    marginBottom: 8,
    color: '#2563EB',
    fontWeight: '500',
  },
  dropdownPanel: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 12,
  },
  optionsScroll: {
    maxHeight: 240,
    marginBottom: 8,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#9CA3AF',
    marginRight: 10,
    textAlign: 'center',
    textAlignVertical: 'center',
    lineHeight: 22,
    color: '#111827',
  },
  checkboxSelected: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
    color: '#FFFFFF',
  },
  optionLabel: {
    fontSize: 14,
    color: '#111827',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  actionButton: {
    color: '#2563EB',
    fontWeight: '600',
  },
});

export default TagsDropdown;

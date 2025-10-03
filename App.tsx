import React from 'react';
import { StatusBar, useColorScheme, View, FlatList } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import appStyles from './src/styles/AppStyles';
import MerchantCard from './src/components/MerchantCard';
import TagsDropdown from './src/components/TagsDropdown';
import { useMerchants } from './src/hooks/useMerchants';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const {
    filteredMerchants,
    allTags,
    selectedTags,
    toggleTag,
    clearAll,
    setSelectedTags,
  } = useMerchants();

  return (
    <View style={appStyles.container}>
      <FlatList
        ListHeaderComponent={
          <TagsDropdown
            insetTop={safeAreaInsets.top}
            dropdownOpen={dropdownOpen}
            setDropdownOpen={setDropdownOpen}
            selectedTags={selectedTags}
            allTags={allTags}
            toggleTag={toggleTag}
            clearAll={clearAll}
            setSelectedTags={setSelectedTags}
          />
        }
        stickyHeaderIndices={[0]}
        contentContainerStyle={appStyles.listContent}
        data={filteredMerchants}
        keyExtractor={m => String(m.id)}
        renderItem={({ item }) => <MerchantCard item={item} />}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}


export default App;

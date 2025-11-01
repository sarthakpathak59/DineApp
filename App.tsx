import React, { useState } from 'react';
import { ScrollView, StatusBar } from 'react-native';
import HeaderBanner from './src/components/HeaderBanner';
// import PromoBanner from './src/Manager/components/PromoSection';
// import OfferCard from '';
import OfferBanner from './src/components/OfferBanner';

import { SafeAreaView } from 'react-native-safe-area-context';
import BannerCarousel from './src/components/BannerCarousel';
import MenuList from './src/components/MenuList/index';
import SearchBar from './src/components/Searchnar';
import CategorySection from './src/components/CategorySection';

const App = () => {
  const [search, setSearch] = useState('');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      
      <HeaderBanner />

      <ScrollView showsVerticalScrollIndicator={false}>
        <BannerCarousel />
        <OfferBanner />
        <SearchBar
          value={search}
          onChangeText={setSearch}
          onSearch={() => console.log('Searching:', search)}
        />
              <CategorySection />

        {/* <SearchBar /> */}
        <MenuList />

        {/* If needed in future */}
        {/* <CategoryTabs /> */}

        {/* <FilterChips /> */}
        {/* <CategorySection /> */}
      </ScrollView>

      {/* <BottomTab /> */}
    </SafeAreaView>
  );

};

export default App;

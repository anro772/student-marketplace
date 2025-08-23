import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  RefreshControl,
  TextInput,
  ActivityIndicator,
  ScrollView,
  Dimensions,
  StatusBar,
} from 'react-native';
import Animated, {
  FadeInDown,
  FadeInUp,
  FadeInLeft,
  FadeInRight,
  ZoomIn,
  BounceIn,
  SlideInRight,
  FlipInEasyX,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withRepeat,
  withSequence,
  withDelay,
  interpolate,
  useAnimatedScrollHandler,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { supabase } from '../../config/supabase';
import { useTheme } from '../../contexts/ThemeContext';
import SkeletonCard from '../../components/SkeletonCard';

const { width } = Dimensions.get('window');
const cardWidth = (width - 45) / 2;

const HomeScreen = ({ navigation }) => {
  const { colors, isDarkMode } = useTheme();
  const styles = createStyles(colors);
  const [listings, setListings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Animated values for micro-interactions
  const scrollY = useSharedValue(0);
  const headerOpacity = useSharedValue(1);
  const headerScale = useSharedValue(1);
  const searchFocus = useSharedValue(0);
  const fabScale = useSharedValue(1);
  const glitchOffset = useSharedValue(0);
  const bloomEffect = useSharedValue(0);

  useEffect(() => {
    fetchCategories();
    fetchListings();
    
    // Start continuous glitch animation for greeting
    glitchOffset.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 3000 }),
        withTiming(2, { duration: 100, easing: Easing.linear }),
        withTiming(-1, { duration: 80, easing: Easing.linear }),
        withTiming(0, { duration: 120, easing: Easing.linear })
      ),
      -1,
      false
    );

    // Start bloom effect
    bloomEffect.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 2000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
  }, []);

  useEffect(() => {
    fetchListings();
  }, [selectedCategory]);

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');
      
      if (error) throw error;
      setCategories(data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchListings = async () => {
    try {
      let query = supabase
        .from('listings')
        .select(`
          *,
          profiles (
            full_name,
            avatar_url
          ),
          categories (
            name
          )
        `)
        .eq('is_available', true)
        .order('created_at', { ascending: false });

      if (selectedCategory) {
        query = query.eq('category_id', selectedCategory);
      }

      const { data, error } = await query;
      
      if (error) throw error;
      setListings(data || []);
    } catch (error) {
      console.error('Error fetching listings:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchListings();
  };

  const filterListings = () => {
    if (!searchQuery) return listings;
    
    return listings.filter(listing =>
      listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (listing.description && listing.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  };

  // Animated handlers
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
      headerOpacity.value = interpolate(
        event.contentOffset.y,
        [0, 100],
        [1, 0.8],
        'clamp'
      );
      headerScale.value = interpolate(
        event.contentOffset.y,
        [0, 100],
        [1, 0.95],
        'clamp'
      );
    },
  });

  const onFabPress = () => {
    fabScale.value = withSequence(
      withSpring(0.8, { damping: 15, stiffness: 400 }),
      withSpring(1.1, { damping: 15, stiffness: 400 }),
      withSpring(1, { damping: 15, stiffness: 400 })
    );
    setTimeout(() => navigation.navigate('CreateListing'), 150);
  };

  const onSearchFocus = () => {
    searchFocus.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const onSearchBlur = () => {
    searchFocus.value = withSpring(0, { damping: 15, stiffness: 300 });
  };

  // Animated styles
  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [
      { scale: headerScale.value },
      {
        translateY: interpolate(
          scrollY.value,
          [0, 100],
          [0, -10],
          'clamp'
        ),
      },
    ],
  }));

  const searchAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: interpolate(
          searchFocus.value,
          [0, 1],
          [1, 1.02],
          'clamp'
        ),
      },
    ],
    shadowOpacity: interpolate(
      searchFocus.value,
      [0, 1],
      [0.1, 0.3],
      'clamp'
    ),
  }));

  const fabAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: fabScale.value }],
  }));

  const glitchAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(
          glitchOffset.value,
          [-1, 0, 1, 2],
          [-3, 0, 2, -1],
          'clamp'
        ),
      },
    ],
  }));

  const bloomAnimatedStyle = useAnimatedStyle(() => ({
    shadowOpacity: interpolate(
      bloomEffect.value,
      [0, 1],
      [0.3, 0.8],
      'clamp'
    ),
    shadowRadius: interpolate(
      bloomEffect.value,
      [0, 1],
      [15, 30],
      'clamp'
    ),
  }));

  // Animated Listing Card Component
  const AnimatedListingCard = ({ item, index }) => {
    const cardScale = useSharedValue(1);
    const cardRotation = useSharedValue(0);
    const cardElevation = useSharedValue(0);
    
    const onPressIn = () => {
      cardScale.value = withSpring(0.95, { damping: 15, stiffness: 400 });
      cardRotation.value = withSpring(Math.random() > 0.5 ? 3 : -3, { damping: 20 });
      cardElevation.value = withSpring(1, { damping: 15, stiffness: 300 });
    };

    const onPressOut = () => {
      cardScale.value = withSpring(1, { damping: 15, stiffness: 400 });
      cardRotation.value = withSpring(0, { damping: 20 });
      cardElevation.value = withSpring(0, { damping: 15, stiffness: 300 });
    };

    const cardAnimatedStyle = useAnimatedStyle(() => ({
      transform: [
        { scale: cardScale.value },
        { rotate: `${cardRotation.value}deg` },
        {
          translateY: interpolate(
            cardElevation.value,
            [0, 1],
            [0, -5],
            'clamp'
          ),
        },
      ],
      shadowOpacity: interpolate(
        cardElevation.value,
        [0, 1],
        [0.15, 0.4],
        'clamp'
      ),
    }));

    return (
      <Animated.View
        entering={FadeInDown.delay(index * 150).springify().damping(15)}
        style={[cardAnimatedStyle, { marginLeft: index % 2 === 0 ? 0 : 15 }]}
      >
        <TouchableOpacity
          style={styles.listingCard}
          onPress={() => navigation.navigate('ListingDetail', { listing: item })}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
          activeOpacity={1}
        >
          <View style={styles.imageContainer}>
            {item.images && item.images[0] ? (
              <Image source={{ uri: item.images[0] }} style={styles.listingImage} />
            ) : (
              <View style={[styles.listingImage, styles.placeholderImage]}>
                <Ionicons name="image-outline" size={40} color={colors.text.muted} />
              </View>
            )}
            
            {/* Animated Price Tag */}
            <Animated.View 
              style={styles.priceTag}
              entering={ZoomIn.delay(index * 200 + 300)}
            >
              <LinearGradient
                colors={colors.gradients.accent}
                style={styles.priceGradient}
              >
                <Text style={styles.priceText}>{item.price} RON</Text>
              </LinearGradient>
            </Animated.View>

            {/* Enhanced Gradient Overlay */}
            <LinearGradient
              colors={colors.gradients.glassDark}
              style={styles.listingOverlay}
            >
              <Text style={styles.listingTitle} numberOfLines={2}>
                {item.title}
              </Text>
              <View style={styles.listingFooter}>
                <LinearGradient
                  colors={colors.gradients.glassAccent}
                  style={styles.categoryBadge}
                >
                  <Ionicons name="apps" size={12} color="#fff" />
                  <Text style={styles.categoryText}>
                    {item.categories?.name || 'Altele'}
                  </Text>
                </LinearGradient>
              </View>
            </LinearGradient>
          </View>

          {/* Animated Favorite Button */}
          <Animated.View
            entering={BounceIn.delay(index * 200 + 500)}
          >
            <TouchableOpacity style={styles.favoriteButton}>
              <LinearGradient
                colors={colors.gradients.rose}
                style={styles.favoriteGradient}
              >
                <Ionicons name="heart-outline" size={18} color="#fff" />
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const SkeletonLoader = () => (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={colors.background} />
      
      {/* Header Skeleton */}
      <LinearGradient
        colors={colors.gradients.bloom}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <View style={{ width: 60, height: 16, backgroundColor: colors.text.white + '60', borderRadius: 8, marginBottom: 8 }} />
            <View style={{ width: 120, height: 28, backgroundColor: colors.text.white + '80', borderRadius: 8 }} />
          </View>
          <View style={{ width: 32, height: 32, backgroundColor: colors.text.white + '40', borderRadius: 16 }} />
        </View>
        
        {/* Search Skeleton */}
        <View style={styles.searchContainer}>
          <View style={[styles.searchBox, { backgroundColor: colors.card }]}>
            <View style={{ width: 20, height: 20, backgroundColor: colors.muted, borderRadius: 10 }} />
            <View style={{ flex: 1, marginLeft: 10, height: 16, backgroundColor: colors.muted, borderRadius: 8 }} />
          </View>
        </View>
      </LinearGradient>
      
      {/* Categories Skeleton */}
      <View style={styles.categoriesSection}>
        <View style={{ width: 100, height: 20, backgroundColor: colors.muted, borderRadius: 8, marginHorizontal: 20, marginBottom: 15 }} />
        <View style={styles.categoriesContainer}>
          {[...Array(4)].map((_, index) => (
            <View key={index} style={[styles.categoryCard]}>
              <View style={[styles.categoryGradient, { backgroundColor: colors.secondary }]} />
              <View style={{ width: 40, height: 12, backgroundColor: colors.muted, borderRadius: 6, marginTop: 6, alignSelf: 'center' }} />
            </View>
          ))}
        </View>
      </View>
      
      {/* Cards Skeleton */}
      <View style={styles.listContainer}>
        <View style={styles.row}>
          <SkeletonCard index={0} />
          <SkeletonCard index={1} />
        </View>
        <View style={styles.row}>
          <SkeletonCard index={2} />
          <SkeletonCard index={3} />
        </View>
      </View>
    </View>
  );
  
  if (loading) {
    return <SkeletonLoader />;
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={colors.background} />
      
      {/* Animated Header with Violet Bloom */}
      <Animated.View style={headerAnimatedStyle}>
        <LinearGradient
          colors={colors.gradients.bloom}
          style={[styles.header, bloomAnimatedStyle]}
        >
          <Animated.View 
            style={styles.headerContent}
            entering={FadeInUp.springify().damping(15)}
          >
            <View>
              <Animated.Text 
                style={[styles.greeting, glitchAnimatedStyle]}
                entering={SlideInRight.delay(200)}
              >
                Bună! 👋
              </Animated.Text>
              <Animated.Text 
                style={styles.headerTitle}
                entering={SlideInRight.delay(400)}
              >
                Ce cauți azi?
              </Animated.Text>
            </View>
            <Animated.View entering={ZoomIn.delay(600)}>
              <TouchableOpacity style={styles.notificationButton}>
                <Ionicons name="notifications-outline" size={24} color="#fff" />
                <Animated.View 
                  style={styles.notificationDot}
                  entering={BounceIn.delay(800)}
                />
              </TouchableOpacity>
            </Animated.View>
          </Animated.View>

          {/* Animated Glassmorphism Search Bar */}
          <Animated.View 
            style={[styles.searchContainer, searchAnimatedStyle]}
            entering={FadeInUp.delay(500).springify()}
          >
            <BlurView intensity={30} tint="light" style={styles.searchBox}>
              <Ionicons name="search" size={20} color={colors.primary} />
              <TextInput
                style={styles.searchInput}
                placeholder="Caută produse..."
                placeholderTextColor={colors.text.muted}
                value={searchQuery}
                onChangeText={setSearchQuery}
                onFocus={onSearchFocus}
                onBlur={onSearchBlur}
              />
              {searchQuery.length > 0 && (
                <Animated.View entering={ZoomIn}>
                  <TouchableOpacity onPress={() => setSearchQuery('')}>
                    <Ionicons name="close-circle" size={20} color={colors.text.muted} />
                  </TouchableOpacity>
                </Animated.View>
              )}
            </BlurView>
          </Animated.View>
        </LinearGradient>
      </Animated.View>

      {/* Animated Categories Section */}
      <Animated.View 
        style={styles.categoriesSection}
        entering={FadeInDown.delay(700)}
      >
        <Text style={styles.sectionTitle}>Categorii</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
          decelerationRate="fast"
          snapToInterval={92}
        >
          <Animated.View entering={SlideInRight.delay(800)}>
            <TouchableOpacity
              onPress={() => setSelectedCategory(null)}
              style={styles.categoryCard}
            >
              <LinearGradient
                colors={!selectedCategory ? colors.gradients.primaryLight : colors.gradients.light}
                style={styles.categoryGradient}
              >
                <Ionicons 
                  name="apps" 
                  size={24} 
                  color={!selectedCategory ? '#fff' : colors.text.secondary} 
                />
                <Text style={[
                  styles.categoryName,
                  !selectedCategory && styles.categoryNameActive
                ]}>
                  Toate
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        
          {categories.map((category, index) => (
            <Animated.View 
              key={category.id}
              entering={SlideInRight.delay(800 + index * 100)}
            >
              <TouchableOpacity
                onPress={() => setSelectedCategory(category.id)}
                style={styles.categoryCard}
              >
                <LinearGradient
                  colors={selectedCategory === category.id ? colors.gradients.accent : colors.gradients.light}
                  style={styles.categoryGradient}
                >
                  <Ionicons 
                    name="apps" 
                    size={24} 
                    color={selectedCategory === category.id ? '#fff' : colors.text.secondary} 
                  />
                  <Text style={[
                    styles.categoryName,
                    selectedCategory === category.id && styles.categoryNameActive
                  ]}>
                    {category.name.split(' ')[0]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </ScrollView>
      </Animated.View>

      {/* Animated Listings with Inertia-based Scroll */}
      <Animated.FlatList
        data={filterListings()}
        renderItem={({ item, index }) => (
          <AnimatedListingCard item={item} index={index} />
        )}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContainer}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
          />
        }
        ListEmptyComponent={
          <Animated.View 
            style={styles.emptyContainer}
            entering={FadeInDown.delay(1000)}
          >
            <LinearGradient
              colors={colors.gradients.light}
              style={styles.emptyGradient}
            >
              <Animated.View entering={BounceIn.delay(1200)}>
                <Ionicons name="basket-outline" size={80} color={colors.text.muted} />
              </Animated.View>
              <Text style={styles.emptyText}>Nu există anunțuri</Text>
              <Text style={styles.emptySubtext}>Fii primul care adaugă un anunț!</Text>
            </LinearGradient>
          </Animated.View>
        }
      />

      {/* Enhanced Floating Action Button with Bloom Effect */}
      <Animated.View
        style={[styles.fab, fabAnimatedStyle, bloomAnimatedStyle]}
        entering={BounceIn.delay(1500)}
      >
        <TouchableOpacity
          onPress={onFabPress}
          activeOpacity={1}
        >
          <LinearGradient
            colors={colors.gradients.rose}
            style={styles.fabGradient}
          >
            <Ionicons name="add" size={30} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const createStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  // Header Styles
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  greeting: {
    color: colors.text.white,
    fontSize: 14,
    fontWeight: '500',
  },
  headerTitle: {
    color: colors.text.white,
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
  },
  notificationDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.destructive,
  },
  
  // Search Styles
  searchContainer: {
    paddingHorizontal: 20,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 50,
    overflow: 'hidden',
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: colors.foreground,
    fontWeight: '500',
  },
  
  // Categories Styles
  categoriesSection: {
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.foreground,
    paddingHorizontal: 20,
    marginBottom: 15,
    letterSpacing: -0.3,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
  },
  categoryCard: {
    marginRight: 12,
  },
  categoryGradient: {
    width: 80,
    height: 80,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  categoryName: {
    fontSize: 11,
    color: colors.text.secondary,
    marginTop: 6,
    fontWeight: '600',
    textAlign: 'center',
  },
  categoryNameActive: {
    color: colors.text.white,
  },
  
  // Listing Styles
  listContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  row: {
    justifyContent: 'space-between',
  },
  listingCard: {
    width: cardWidth,
    height: 240,
    marginBottom: 15,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: colors.glitch.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    backgroundColor: colors.card,
  },
  imageContainer: {
    flex: 1,
    position: 'relative',
  },
  listingImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  placeholderImage: {
    backgroundColor: colors.muted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  // Price Tag Styles
  priceTag: {
    position: 'absolute',
    top: 10,
    left: 10,
    borderRadius: 15,
    overflow: 'hidden',
  },
  priceGradient: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  priceBlur: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  priceText: {
    color: colors.text.white,
    fontWeight: 'bold',
    fontSize: 14,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  
  // Listing Overlay
  listingOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
  },
  listingTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text.white,
    marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  listingFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  categoryText: {
    color: colors.text.white,
    fontSize: 10,
    marginLeft: 4,
    fontWeight: '500',
  },
  
  // Favorite Button
  favoriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
  },
  favoriteGradient: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteBlur: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  // Empty State
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 50,
  },
  emptyGradient: {
    padding: 40,
    borderRadius: 30,
    alignItems: 'center',
  },
  emptyText: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.foreground,
  },
  emptySubtext: {
    marginTop: 8,
    fontSize: 14,
    color: colors.mutedForeground,
  },
  
  // Enhanced FAB Styles
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    shadowColor: colors.glitch.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 10,
  },
  fabGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;
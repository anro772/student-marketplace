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
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { supabase } from '../../config/supabase';
import { colors } from '../../styles/colors';

const { width } = Dimensions.get('window');
const cardWidth = (width - 45) / 2;

const HomeScreen = ({ navigation }) => {
  const [listings, setListings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    fetchCategories();
    fetchListings();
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
      listing.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const getCategoryIcon = (categoryName) => {
    const icons = {
      'Cărți & Materiale de studiu': 'book',
      'Electronice': 'laptop',
      'Mobilă': 'bed',
      'Îmbrăcăminte': 'shirt',
      'Sport & Fitness': 'fitness',
      'Transport': 'car',
      'Tutoring & Servicii': 'school',
      'Bilete & Evenimente': 'ticket',
      'Cazare': 'home',
      'Altele': 'apps',
    };
    return icons[categoryName] || 'apps';
  };

  const renderListing = ({ item, index }) => (
    <TouchableOpacity
      style={[styles.listingCard, { marginLeft: index % 2 === 0 ? 0 : 15 }]}
      onPress={() => navigation.navigate('ListingDetail', { listing: item })}
      activeOpacity={0.9}
    >
      <LinearGradient
        colors={['rgba(255,255,255,0)', 'rgba(0,0,0,0.8)']}
        style={styles.imageGradient}
      >
        {item.images && item.images[0] ? (
          <Image source={{ uri: item.images[0] }} style={styles.listingImage} />
        ) : (
          <View style={[styles.listingImage, styles.placeholderImage]}>
            <Ionicons name="image-outline" size={40} color={colors.text.light} />
          </View>
        )}
        
        <View style={styles.priceTag}>
          <Text style={styles.priceText}>{item.price} RON</Text>
        </View>

        <View style={styles.listingOverlay}>
          <Text style={styles.listingTitle} numberOfLines={2}>
            {item.title}
          </Text>
          <View style={styles.listingFooter}>
            <View style={styles.categoryBadge}>
              <Ionicons name={getCategoryIcon(item.categories?.name)} size={12} color="#fff" />
              <Text style={styles.categoryText}>{item.categories?.name}</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      <TouchableOpacity style={styles.favoriteButton}>
        <Ionicons name="heart-outline" size={20} color="#fff" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <LinearGradient
        colors={colors.gradients.light}
        style={styles.centerContainer}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </LinearGradient>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header with gradient */}
      <LinearGradient
        colors={colors.gradients.purple}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Bună! 👋</Text>
            <Text style={styles.headerTitle}>Ce cauți azi?</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color="#fff" />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <BlurView intensity={20} tint="light" style={styles.searchBox}>
            <Ionicons name="search" size={20} color={colors.primary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Caută produse..."
              placeholderTextColor={colors.text.light}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color={colors.text.light} />
              </TouchableOpacity>
            )}
          </BlurView>
        </View>
      </LinearGradient>

      {/* Categories */}
      <View style={styles.categoriesSection}>
        <Text style={styles.sectionTitle}>Categorii</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          <TouchableOpacity
            onPress={() => setSelectedCategory(null)}
            style={styles.categoryCard}
          >
            <LinearGradient
              colors={!selectedCategory ? colors.gradients.primary : ['#f0f0f0', '#f0f0f0']}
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
          
          {categories.map(category => (
            <TouchableOpacity
              key={category.id}
              onPress={() => setSelectedCategory(category.id)}
              style={styles.categoryCard}
            >
              <LinearGradient
                colors={selectedCategory === category.id ? colors.gradients.primary : ['#f0f0f0', '#f0f0f0']}
                style={styles.categoryGradient}
              >
                <Ionicons 
                  name={getCategoryIcon(category.name)} 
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
          ))}
        </ScrollView>
      </View>

      {/* Listings */}
      <FlatList
        data={filterListings()}
        renderItem={renderListing}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <LinearGradient
              colors={colors.gradients.light}
              style={styles.emptyGradient}
            >
              <Ionicons name="basket-outline" size={80} color={colors.text.light} />
              <Text style={styles.emptyText}>Nu există anunțuri</Text>
              <Text style={styles.emptySubtext}>Fii primul care adaugă un anunț!</Text>
            </LinearGradient>
          </View>
        }
      />

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreateListing')}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={colors.gradients.secondary}
          style={styles.fabGradient}
        >
          <Ionicons name="add" size={30} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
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
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  notificationButton: {
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
  searchContainer: {
    paddingHorizontal: 20,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 50,
    overflow: 'hidden',
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: colors.text.primary,
  },
  categoriesSection: {
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text.primary,
    paddingHorizontal: 20,
    marginBottom: 15,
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
    fontSize: 12,
    color: colors.text.secondary,
    marginTop: 8,
    fontWeight: '600',
  },
  categoryNameActive: {
    color: '#fff',
  },
  listContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  listingCard: {
    width: cardWidth,
    height: 220,
    marginBottom: 15,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  imageGradient: {
    flex: 1,
  },
  listingImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  placeholderImage: {
    backgroundColor: colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  priceTag: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  priceText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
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
    color: '#fff',
    marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.5)',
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
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: {
    color: '#fff',
    fontSize: 10,
    marginLeft: 4,
  },
  favoriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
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
    color: colors.text.primary,
  },
  emptySubtext: {
    marginTop: 8,
    fontSize: 14,
    color: colors.text.secondary,
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  fabGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 10,
  },
});

export default HomeScreen;
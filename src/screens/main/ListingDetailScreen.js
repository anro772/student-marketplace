import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../../config/supabase';
import { useAuth } from '../../contexts/AuthContext';

const ListingDetailScreen = ({ route, navigation }) => {
  const { listing: initialListing } = route.params;
  const { user } = useAuth();
  const [listing, setListing] = useState(initialListing);
  const [seller, setSeller] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    fetchListingDetails();
    checkIfFavorite();
    incrementViewCount();
  }, []);

  const fetchListingDetails = async () => {
    try {
      const { data, error } = await supabase
        .from('listings')
        .select(`
          *,
          profiles (
            id,
            full_name,
            email,
            phone_number,
            avatar_url,
            university
          ),
          categories (
            name
          )
        `)
        .eq('id', listing.id)
        .single();

      if (error) throw error;
      
      setListing(data);
      setSeller(data.profiles);
    } catch (error) {
      console.error('Error fetching listing details:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkIfFavorite = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('favorites')
        .select('id')
        .eq('user_id', user.id)
        .eq('listing_id', listing.id)
        .single();

      setIsFavorite(!!data);
    } catch (error) {
      console.error('Error checking favorite:', error);
    }
  };

  const incrementViewCount = async () => {
    try {
      await supabase
        .from('listings')
        .update({ views_count: listing.views_count + 1 })
        .eq('id', listing.id);
    } catch (error) {
      console.error('Error incrementing view count:', error);
    }
  };

  const toggleFavorite = async () => {
    if (!user) {
      Alert.alert('Eroare', 'Trebuie să fii conectat pentru a salva anunțuri');
      return;
    }

    try {
      if (isFavorite) {
        await supabase
          .from('favorites')
          .delete()
          .eq('user_id', user.id)
          .eq('listing_id', listing.id);
      } else {
        await supabase
          .from('favorites')
          .insert([
            {
              user_id: user.id,
              listing_id: listing.id,
            },
          ]);
      }
      setIsFavorite(!isFavorite);
    } catch (error) {
      Alert.alert('Eroare', 'Nu s-a putut salva anunțul');
    }
  };

  const handleContact = () => {
    if (!user) {
      Alert.alert('Eroare', 'Trebuie să fii conectat pentru a contacta vânzătorul');
      return;
    }

    Alert.alert(
      'Contactează vânzătorul',
      'Cum dorești să contactezi vânzătorul?',
      [
        {
          text: 'Email',
          onPress: () => {
            Linking.openURL(`mailto:${seller.email}?subject=Despre anunțul: ${listing.title}`);
          },
        },
        seller.phone_number && {
          text: 'Telefon',
          onPress: () => {
            Linking.openURL(`tel:${seller.phone_number}`);
          },
        },
        {
          text: 'Anulează',
          style: 'cancel',
        },
      ].filter(Boolean)
    );
  };

  const handleDelete = () => {
    Alert.alert(
      'Șterge anunțul',
      'Ești sigur că vrei să ștergi acest anunț?',
      [
        {
          text: 'Anulează',
          style: 'cancel',
        },
        {
          text: 'Șterge',
          style: 'destructive',
          onPress: async () => {
            try {
              await supabase
                .from('listings')
                .delete()
                .eq('id', listing.id);
              
              Alert.alert('Succes', 'Anunțul a fost șters');
              navigation.goBack();
            } catch (error) {
              Alert.alert('Eroare', 'Nu s-a putut șterge anunțul');
            }
          },
        },
      ]
    );
  };

  const getConditionText = (condition) => {
    const conditions = {
      new: 'Nou',
      like_new: 'Ca nou',
      good: 'Bună',
      fair: 'Acceptabilă',
      poor: 'Uzată',
    };
    return conditions[condition] || condition;
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3498db" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        {listing.images && listing.images.length > 0 ? (
          <>
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onScroll={(event) => {
                const slideSize = event.nativeEvent.layoutMeasurement.width;
                const index = event.nativeEvent.contentOffset.x / slideSize;
                setCurrentImageIndex(Math.round(index));
              }}
              scrollEventThrottle={200}
            >
              {listing.images.map((image, index) => (
                <Image
                  key={index}
                  source={{ uri: image }}
                  style={styles.image}
                />
              ))}
            </ScrollView>
            {listing.images.length > 1 && (
              <View style={styles.pagination}>
                {listing.images.map((_, index) => (
                  <View
                    key={index}
                    style={[
                      styles.paginationDot,
                      index === currentImageIndex && styles.paginationDotActive,
                    ]}
                  />
                ))}
              </View>
            )}
          </>
        ) : (
          <View style={styles.placeholderImage}>
            <Ionicons name="image-outline" size={100} color="#ccc" />
          </View>
        )}
        
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={toggleFavorite}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={30}
            color={isFavorite ? '#e74c3c' : '#fff'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{listing.title}</Text>
          <Text style={styles.price}>{listing.price} RON</Text>
        </View>

        <View style={styles.metaContainer}>
          <View style={styles.metaItem}>
            <Ionicons name="pricetag-outline" size={16} color="#7f8c8d" />
            <Text style={styles.metaText}>{listing.categories?.name}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="cube-outline" size={16} color="#7f8c8d" />
            <Text style={styles.metaText}>{getConditionText(listing.condition)}</Text>
          </View>
          {listing.location && (
            <View style={styles.metaItem}>
              <Ionicons name="location-outline" size={16} color="#7f8c8d" />
              <Text style={styles.metaText}>{listing.location}</Text>
            </View>
          )}
        </View>

        {listing.description && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Descriere</Text>
            <Text style={styles.description}>{listing.description}</Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vânzător</Text>
          <View style={styles.sellerInfo}>
            <View style={styles.sellerAvatar}>
              {seller?.avatar_url ? (
                <Image source={{ uri: seller.avatar_url }} style={styles.avatar} />
              ) : (
                <Ionicons name="person-circle" size={50} color="#ccc" />
              )}
            </View>
            <View style={styles.sellerDetails}>
              <Text style={styles.sellerName}>{seller?.full_name}</Text>
              {seller?.university && (
                <Text style={styles.sellerUniversity}>{seller.university}</Text>
              )}
              <Text style={styles.sellerEmail}>{seller?.email}</Text>
            </View>
          </View>
        </View>

        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Ionicons name="eye-outline" size={20} color="#7f8c8d" />
            <Text style={styles.statText}>{listing.views_count} vizualizări</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="calendar-outline" size={20} color="#7f8c8d" />
            <Text style={styles.statText}>
              Publicat {new Date(listing.created_at).toLocaleDateString('ro-RO')}
            </Text>
          </View>
        </View>

        {user?.id === listing.user_id ? (
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.actionButton, styles.editButton]}
              onPress={() => Alert.alert('Info', 'Funcționalitate în dezvoltare')}
            >
              <Ionicons name="create-outline" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Editează</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, styles.deleteButton]}
              onPress={handleDelete}
            >
              <Ionicons name="trash-outline" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Șterge</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.contactButton} onPress={handleContact}>
            <Ionicons name="chatbubble-outline" size={20} color="#fff" />
            <Text style={styles.contactButtonText}>Contactează vânzătorul</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    position: 'relative',
    backgroundColor: '#fff',
  },
  image: {
    width: 400,
    height: 300,
    resizeMode: 'cover',
  },
  placeholderImage: {
    width: '100%',
    height: 300,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pagination: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginHorizontal: 4,
  },
  paginationDotActive: {
    backgroundColor: '#fff',
  },
  favoriteButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  metaContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
    marginBottom: 10,
  },
  metaText: {
    marginLeft: 5,
    color: '#7f8c8d',
    fontSize: 14,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#34495e',
    lineHeight: 24,
  },
  sellerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
  },
  sellerAvatar: {
    marginRight: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  sellerDetails: {
    flex: 1,
  },
  sellerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 2,
  },
  sellerUniversity: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 2,
  },
  sellerEmail: {
    fontSize: 14,
    color: '#3498db',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    marginLeft: 5,
    color: '#7f8c8d',
    fontSize: 14,
  },
  contactButton: {
    backgroundColor: '#3498db',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  actionButton: {
    flex: 0.48,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    borderRadius: 10,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  editButton: {
    backgroundColor: '#3498db',
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
  },
});

export default ListingDetailScreen;
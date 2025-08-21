import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../config/supabase';

const ProfileScreen = ({ navigation }) => {
  const { user, profile, signOut } = useAuth();
  const [myListings, setMyListings] = useState([]);
  const [stats, setStats] = useState({
    totalListings: 0,
    activeListings: 0,
    totalViews: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (user) {
      fetchUserData();
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      // Fetch user's listings
      const { data: listings, error: listingsError } = await supabase
        .from('listings')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (listingsError) throw listingsError;
      
      setMyListings(listings || []);

      // Calculate stats
      const totalViews = listings?.reduce((sum, listing) => sum + listing.views_count, 0) || 0;
      const activeListings = listings?.filter(listing => listing.is_available).length || 0;

      setStats({
        totalListings: listings?.length || 0,
        activeListings,
        totalViews,
      });
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchUserData();
  };

  const handleSignOut = () => {
    Alert.alert(
      'Deconectare',
      'Ești sigur că vrei să te deconectezi?',
      [
        {
          text: 'Anulează',
          style: 'cancel',
        },
        {
          text: 'Deconectează-mă',
          onPress: async () => {
            await signOut();
          },
        },
      ]
    );
  };

  const toggleListingAvailability = async (listingId, currentStatus) => {
    try {
      const { error } = await supabase
        .from('listings')
        .update({ is_available: !currentStatus })
        .eq('id', listingId);

      if (error) throw error;
      
      fetchUserData();
    } catch (error) {
      Alert.alert('Eroare', 'Nu s-a putut actualiza statusul anunțului');
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3498db" />
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="person-circle-outline" size={100} color="#ccc" />
        <Text style={styles.emptyText}>Nu ești conectat</Text>
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.loginButtonText}>Conectează-te</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={['#3498db']}
        />
      }
    >
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          {profile?.avatar_url ? (
            <Image source={{ uri: profile.avatar_url }} style={styles.avatar} />
          ) : (
            <Ionicons name="person-circle" size={100} color="#ccc" />
          )}
        </View>
        
        <Text style={styles.name}>{profile?.full_name || 'Utilizator'}</Text>
        <Text style={styles.email}>{profile?.email}</Text>
        {profile?.university && (
          <Text style={styles.university}>{profile.university}</Text>
        )}
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{stats.totalListings}</Text>
          <Text style={styles.statLabel}>Anunțuri</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{stats.activeListings}</Text>
          <Text style={styles.statLabel}>Active</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{stats.totalViews}</Text>
          <Text style={styles.statLabel}>Vizualizări</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Acțiuni rapide</Text>
        
        <TouchableOpacity
          style={styles.actionItem}
          onPress={() => Alert.alert('Info', 'Funcționalitate în dezvoltare')}
        >
          <Ionicons name="create-outline" size={24} color="#3498db" />
          <Text style={styles.actionText}>Editează profilul</Text>
          <Ionicons name="chevron-forward" size={24} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionItem}
          onPress={() => navigation.navigate('CreateListing')}
        >
          <Ionicons name="add-circle-outline" size={24} color="#27ae60" />
          <Text style={styles.actionText}>Adaugă anunț nou</Text>
          <Ionicons name="chevron-forward" size={24} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionItem}
          onPress={() => navigation.navigate('Favorites')}
        >
          <Ionicons name="heart-outline" size={24} color="#e74c3c" />
          <Text style={styles.actionText}>Anunțuri salvate</Text>
          <Ionicons name="chevron-forward" size={24} color="#ccc" />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Anunțurile mele</Text>
        
        {myListings.length > 0 ? (
          myListings.map(listing => (
            <TouchableOpacity
              key={listing.id}
              style={styles.listingItem}
              onPress={() => navigation.navigate('ListingDetail', { listing })}
            >
              <View style={styles.listingInfo}>
                <Text style={styles.listingTitle} numberOfLines={1}>
                  {listing.title}
                </Text>
                <Text style={styles.listingPrice}>{listing.price} RON</Text>
                <View style={styles.listingMeta}>
                  <View style={[
                    styles.statusBadge,
                    listing.is_available ? styles.statusActive : styles.statusInactive
                  ]}>
                    <Text style={styles.statusText}>
                      {listing.is_available ? 'Activ' : 'Inactiv'}
                    </Text>
                  </View>
                  <Text style={styles.listingViews}>
                    {listing.views_count} vizualizări
                  </Text>
                </View>
              </View>
              
              <TouchableOpacity
                style={styles.toggleButton}
                onPress={() => toggleListingAvailability(listing.id, listing.is_available)}
              >
                <Ionicons
                  name={listing.is_available ? 'eye-off-outline' : 'eye-outline'}
                  size={24}
                  color="#666"
                />
              </TouchableOpacity>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyListings}>
            <Text style={styles.emptyListingsText}>Nu ai anunțuri publicate</Text>
          </View>
        )}
      </View>

      <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
        <Ionicons name="log-out-outline" size={24} color="#fff" />
        <Text style={styles.signOutButtonText}>Deconectare</Text>
      </TouchableOpacity>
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
    padding: 20,
  },
  profileHeader: {
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  avatarContainer: {
    marginBottom: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  email: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 5,
  },
  university: {
    fontSize: 14,
    color: '#3498db',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  statLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 5,
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 10,
    paddingVertical: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  actionText: {
    flex: 1,
    fontSize: 16,
    color: '#2c3e50',
    marginLeft: 15,
  },
  listingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  listingInfo: {
    flex: 1,
  },
  listingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 5,
  },
  listingPrice: {
    fontSize: 14,
    color: '#27ae60',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  listingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 10,
  },
  statusActive: {
    backgroundColor: '#d4edda',
  },
  statusInactive: {
    backgroundColor: '#f8d7da',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  listingViews: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  toggleButton: {
    padding: 10,
  },
  emptyListings: {
    paddingVertical: 30,
    alignItems: 'center',
  },
  emptyListingsText: {
    fontSize: 16,
    color: '#999',
  },
  signOutButton: {
    flexDirection: 'row',
    backgroundColor: '#e74c3c',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    margin: 20,
    borderRadius: 10,
  },
  signOutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    marginTop: 20,
  },
  loginButton: {
    marginTop: 20,
    backgroundColor: '#3498db',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ProfileScreen;
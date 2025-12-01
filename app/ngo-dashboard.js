// app/ngo-dashboard.js (Fixed: FlatList + proper image fallback)
import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Rect, Path, Circle } from 'react-native-svg';

// Local PNG fallback (add this file)
const FALLBACK_PNG = require('../assets/fallback-food.png');

const FALLBACK_FOOD_SVG = () => (
  <Svg width="100" height="100" viewBox="0 0 100 100">
    <Rect width="100" height="100" rx="12" fill="#F5F5F5" />
    <Path
      d="M20 30 Q30 20 50 25 Q70 30 80 35 L75 60 Q65 65 50 60 Q35 55 25 60 Z"
      fill="#E8F5E8"
      stroke="#4CAF50"
      strokeWidth="2"
    />
    <Path
      d="M30 45 Q40 40 50 45 Q60 50 65 45 L60 55 Q55 58 50 55 Q45 52 40 55 Z"
      fill="#C8E6C9"
    />
    <Circle cx="45" cy="35" r="3" fill="#4CAF50" />
    <Circle cx="55" cy="38" r="2.5" fill="#4CAF50" />
  </Svg>
);

const shuffledFoods = [
  {
    id: '7',
    name: 'Veggie Pasta Primavera',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3adc590e6c5?w=400&h=300&fit=crop',
    quantity: '8 bowls',
    restaurant: 'Green Leaf Pasta',
    distance: '0.8 km',
    expiry: '5 hours',
    category: 'Vegetarian',
    rating: 4.8,
  },
  {
    id: '8',
    name: 'Fresh Garden Salad',
    image:
      'https://images.unsplash.com/photo-1546793665-cda39a5d23b5?w=400&h=300&fit=crop',
    quantity: '12 bowls',
    restaurant: 'Salad Haven',
    distance: '1.5 km',
    expiry: '3 hours',
    category: 'Vegan',
    rating: 4.9,
  },
  {
    id: '9',
    name: 'Butter Chicken Rice',
    image:
      'https://images.unsplash.com/photo-1598627082112-0e25a25f49a4?w=400&h=300&fit=crop',
    quantity: '10 portions',
    restaurant: 'Spice Junction',
    distance: '2.3 km',
    expiry: '4 hours',
    category: 'Non-Vegetarian',
    rating: 4.7,
  },
  {
    id: '10',
    name: 'Croissant Assortment',
    image:
      'https://images.unsplash.com/photo-1588717753285-2d9a158f98d4?w=400&h=300&fit=crop',
    quantity: '20 pieces',
    restaurant: 'Morning Bake',
    distance: '0.4 km',
    expiry: '1 day',
    category: 'Bakery',
    rating: 4.9,
  },
  {
    id: '11',
    name: 'Tropical Fruit Smoothies',
    image:
      'https://images.unsplash.com/photo-1579586140626-7173088ab7e7?w=400&h=300&fit=crop',
    quantity: '15 cups',
    restaurant: 'Juice Paradise',
    distance: '1.0 km',
    expiry: '2 hours',
    category: 'Beverages',
    rating: 4.8,
  },
  {
    id: '12',
    name: 'Margherita Pizza',
    image:
      'https://images.unsplash.com/photo-1574071318509-05bbeb8b8d5b?w=400&h=300&fit=crop',
    quantity: '6 pizzas',
    restaurant: 'Pizza Piazza',
    distance: '1.7 km',
    expiry: '6 hours',
    category: 'Vegetarian',
    rating: 4.6,
  },
];

export default function NGODashboard() {
  const [foods, setFoods] = useState(shuffledFoods);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingFoodId, setLoadingFoodId] = useState(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const router = useRouter();

  const categories = ['All', 'Vegetarian', 'Vegan', 'Non-Vegetarian', 'Bakery', 'Beverages'];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      const shuffled = [...foods].sort(() => Math.random() - 0.5);
      setFoods(shuffled);
    }, 1500);
  };

  const handleRequest = (foodId) => {
    setLoadingFoodId(foodId);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setLoadingFoodId(null);

      Alert.alert(
        'Request Successful! 🎉',
        'Your pickup request has been sent. Restaurant will contact you within 30 mins.',
      );

      setFoods(prev =>
        prev.map(food =>
          food.id === foodId
            ? { ...food, requested: true, requests: (food.requests || 0) + 1 }
            : food,
        ),
      );
    }, 2000);
  };

  const filteredFoods = foods.filter(food => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      food.name.toLowerCase().includes(q) ||
      food.restaurant.toLowerCase().includes(q);
    const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const stats = {
    available: filteredFoods.length,
    collected: Math.floor(foods.length * 0.7),
    mealsServed: 1564,
  };

  const StatsCard = ({ icon, value, label, color }) => (
    <Animated.View style={[styles.statCard, { opacity: fadeAnim }]}>
      <View style={[styles.statIcon, { backgroundColor: color }]}>
        <Ionicons name={icon} size={20} color="#FFF" />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Animated.View>
  );

  const FoodCard = ({ item }) => {
    const [imageError, setImageError] = useState(false);

    return (
      <Animated.View style={[styles.foodCard, { opacity: fadeAnim }]}>
        <View style={styles.cardHeader}>
          <View style={styles.restaurantInfo}>
            <Ionicons name="restaurant-outline" size={16} color="#4CAF50" />
            <Text style={styles.restaurantName} numberOfLines={1}>
              {item.restaurant}
            </Text>
          </View>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color="#FFA726" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>

        <View style={styles.foodContent}>
          <View style={styles.imageContainer}>
            {item.image && !imageError ? (
              <Image
                source={{ uri: item.image }}
                style={styles.foodImage}
                defaultSource={FALLBACK_PNG}
                onError={() => setImageError(true)}
              />
            ) : (
              <FALLBACK_FOOD_SVG />
            )}
          </View>
          <View style={styles.foodDetails}>
            <Text style={styles.foodName} numberOfLines={2}>
              {item.name}
            </Text>
            <Text style={styles.foodQuantity}>{item.quantity}</Text>

            <View style={styles.detailsRow}>
              <View style={styles.detailItem}>
                <Ionicons name="location-outline" size={14} color="#666" />
                <Text style={styles.detailText}>{item.distance}</Text>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="time-outline" size={14} color="#666" />
                <Text style={styles.detailText}>{item.expiry}</Text>
              </View>
            </View>

            <View style={styles.categoryTag}>
              <Text style={styles.categoryTagText}>{item.category}</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.requestButton, item.requested && styles.requestButtonDisabled]}
          onPress={() => handleRequest(item.id)}
          disabled={item.requested || isLoading}
          activeOpacity={0.8}
        >
          {isLoading && loadingFoodId === item.id ? (
            <View style={styles.loadingSpinner}>
              <Animated.View
                style={[
                  styles.spinnerIcon,
                  {
                    transform: [
                      {
                        rotate: fadeAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: ['0deg', '360deg'],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <Ionicons name="refresh" size={16} color="#FFF" />
              </Animated.View>
              <Text style={styles.requestButtonText}>Requesting...</Text>
            </View>
          ) : item.requested ? (
            <View style={styles.requestedContainer}>
              <Ionicons name="checkmark-circle" size={18} color="#FFF" />
              <Text style={styles.requestButtonText}>Requested ✓</Text>
            </View>
          ) : (
            <View style={styles.buttonContent}>
              <Ionicons name="add-circle" size={18} color="#FFF" />
              <Text style={styles.requestButtonText}>Request Pickup</Text>
            </View>
          )}
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const ListHeader = () => (
    <View>
      {/* Hero Header */}
      <View style={styles.header}>
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Hope Foundation 🌱</Text>
          <Text style={styles.subtitle}>Fresh donations nearby</Text>
        </View>

        <View style={styles.statsRow}>
          <StatsCard
            icon="restaurant-outline"
            value={stats.available.toString()}
            label="Available"
            color="#4CAF50"
          />
          <StatsCard
            icon="handshake-outline"
            value={stats.collected.toString()}
            label="Collected"
            color="#2196F3"
          />
          <StatsCard
            icon="people-outline"
            value={stats.mealsServed.toLocaleString()}
            label="Meals"
            color="#FF9800"
          />
        </View>
      </View>

      {/* Search & Filters */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search food or restaurants..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="close-circle-outline" size={20} color="#999" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Category Chips */}
      <View style={styles.categorySection}>
        <FlatList
          data={categories}
          keyExtractor={item => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
          renderItem={({ item: category }) => (
            <TouchableOpacity
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(category)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  selectedCategory === category && styles.categoryChipTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Listings title */}
      <View style={styles.listingsSection}>
        <View style={styles.listingsHeader}>
          <Text style={styles.sectionTitle}>Available Now ({filteredFoods.length})</Text>
        </View>
      </View>
    </View>
  );

  const ListEmpty = () => (
    <View style={[styles.listingsSection, { paddingTop: 0 }]}>
      <View style={styles.emptyState}>
        <Ionicons name="fast-food-outline" size={64} color="#E0E0E0" />
        <Text style={styles.emptyStateTitle}>No food donations found</Text>
        <Text style={styles.emptyStateSubtitle}>
          Try different search terms or categories
        </Text>
        <TouchableOpacity
          style={styles.resetButton}
          onPress={() => {
            setSearchQuery('');
            setSelectedCategory('All');
          }}
        >
          <Text style={styles.resetButtonText}>Show All Donations</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Food Donations',
          headerStyle: {
            backgroundColor: '#FFF',
            height: 60,
            shadowOpacity: 0,
            elevation: 0,
          },
          headerTintColor: '#2E7D32',
          headerTitleStyle: { fontWeight: '600', fontSize: 18 },
          headerRight: () => (
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => router.push('/profile')}
              activeOpacity={0.7}
            >
              <Ionicons name="person-circle-outline" size={26} color="#2E7D32" />
            </TouchableOpacity>
          ),
        }}
      />

      <FlatList
        data={filteredFoods}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <FoodCard item={item} />}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#4CAF50']}
            tintColor="#4CAF50"
            progressBackgroundColor="#F8F9FA"
          />
        }
      />

      <View style={styles.bottomNav}>
        <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
          <View style={styles.navIconActive}>
            <Ionicons name="home-outline" size={24} color="#4CAF50" />
          </View>
          <Text style={styles.navTextActive}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/requests')}
          activeOpacity={0.7}
        >
          <Ionicons name="document-text-outline" size={24} color="#666" />
          <Text style={styles.navText}>Requests</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/analytics')}
          activeOpacity={0.7}
        >
          <Ionicons name="bar-chart-outline" size={24} color="#666" />
          <Text style={styles.navText}>Analytics</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/profile')}
          activeOpacity={0.7}
        >
          <Ionicons name="person-outline" size={24} color="#666" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FA' 
  },
  scrollView: { flex: 1 },
  scrollContent: { paddingBottom: 120 },
  header: {
    backgroundColor: '#FFF',
    padding: 20,
    paddingTop: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    margin: 16,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  welcomeSection: { marginBottom: 24 },
  welcomeText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    backgroundColor: '#FFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  statIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  searchSection: { paddingHorizontal: 20, paddingVertical: 12 },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  searchIcon: { marginRight: 12 },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    paddingVertical: 2,
  },
  clearButton: { padding: 4 },
  categorySection: { paddingHorizontal: 20, paddingBottom: 12 },
  categoryScrollView: { height: 44 },
  categoryScroll: {
    paddingRight: 20,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    minWidth: 60,
    alignItems: 'center',
  },
  categoryChipActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  categoryChipText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  categoryChipTextActive: {
    color: '#FFF',
  },
  listingsSection: { flex: 1, paddingHorizontal: 20 },
  listingsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  foodList: { paddingBottom: 40 },
  foodCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  restaurantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  restaurantName: {
    fontSize: 15,
    color: '#4CAF50',
    fontWeight: '700',
    marginLeft: 6,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 13,
    color: '#FF9800',
    fontWeight: '700',
    marginLeft: 3,
  },
  foodContent: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  imageContainer: {
    width: 92,
    height: 92,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#F8F9FA',
  },
  foodImage: {
    width: 92,
    height: 92,
    borderRadius: 14,
  },
  foodDetails: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'space-between',
  },
  foodName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A1A',
    lineHeight: 22,
    marginBottom: 4,
  },
  foodQuantity: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '700',
    marginBottom: 12,
  },
  detailsRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  detailText: {
    fontSize: 13,
    color: '#666',
    marginLeft: 5,
    fontWeight: '500',
  },
  categoryTag: {
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  categoryTagText: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '700',
  },
  requestButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  requestButtonDisabled: {
    backgroundColor: '#A5D6A7',
    shadowOpacity: 0,
    elevation: 0,
  },
  loadingSpinner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spinnerIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  requestedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  requestButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
    backgroundColor: '#FFF',
    borderRadius: 20,
    marginTop: 20,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#666',
    marginTop: 20,
    marginBottom: 8,
  },
  emptyStateSubtitle: {
    fontSize: 15,
    color: '#999',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 21,
  },
  resetButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 12,
  },
  resetButtonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
  },
  navItemActive: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
  },
  navIconActive: {
    backgroundColor: '#E8F5E8',
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  navText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  navTextActive: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '700',
  },
  headerButton: { padding: 4, marginRight: 8 },
});

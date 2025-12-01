// app/restaurant-dashboard.js (Fixed: no nested ScrollView, image fallbacks)
import { useRouter, Stack } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Local PNG fallback image
const FALLBACK_FOOD_PNG = require('../assets/fallback-food.png');

const fallbackColors = ['#A5D6A7', '#81C784', '#66BB6A', '#4CAF50', '#388E3C'];

const generateFallback = (name) => {
  const initials = name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
  const colorIndex = name.charCodeAt(0) % fallbackColors.length;
  return { initials, bgColor: fallbackColors[colorIndex] };
};

const initialFoodItems = [
  {
    id: '101',
    name: 'Zesty Quinoa Salad',
    image:
      'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=300&fit=crop',
    quantity: '6 bowls',
    added: '15 mins ago',
    status: 'Available',
    requests: 1,
    expiry: '5 hours',
    category: 'Vegan',
    priority: false,
    promoted: false,
    location: 'Kitchen A',
  },
  {
    id: '102',
    name: 'Smoky BBQ Jackfruit',
    image:
      'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&h=300&fit=crop',
    quantity: '8 trays',
    added: '40 mins ago',
    status: 'Reserved',
    requests: 3,
    expiry: '7 hours',
    category: 'Vegan',
    priority: true,
    promoted: true,
    location: 'Main Counter',
  },
  {
    id: '103',
    name: 'Creamy Mushroom Stroganoff',
    image: '',
    quantity: '4 servings',
    added: '1 hour ago',
    status: 'Available',
    requests: 0,
    expiry: '4 hours',
    category: 'Vegetarian',
    priority: false,
    promoted: false,
    location: 'Prep Area',
  },
  {
    id: '104',
    name: 'Fresh Mango Chutney Packs',
    image:
      'https://images.unsplash.com/photo-1576402187872-4f63b32a0688?w=400&h=300&fit=crop',
    quantity: '10 packs',
    added: '25 mins ago',
    status: 'Accepted',
    requests: 2,
    expiry: '6 hours',
    category: 'Vegan',
    priority: false,
    promoted: false,
    location: 'Pantry',
  },
  {
    id: '105',
    name: 'Spiced Lentil Soup',
    image:
      'https://images.unsplash.com/photo-1509474520651-7c9c837cab39?w=400&h=300&fit=crop',
    quantity: '5 litres',
    added: '2 hours ago',
    status: 'Collected',
    requests: 5,
    expiry: '3 hours',
    category: 'Vegan',
    priority: true,
    promoted: false,
    location: 'Kitchen B',
  },
  {
    id: '106',
    name: 'Stuffed Bell Peppers',
    image: 'invalid-url', // will force fallback
    quantity: '7 plates',
    added: '50 mins ago',
    status: 'Reserved',
    requests: 1,
    expiry: '7 hours',
    category: 'Vegetarian',
    priority: false,
    promoted: true,
    location: 'Display Area',
  },
];

export default function RestaurantDashboard() {
  const [foodItems, setFoodItems] = useState(initialFoodItems);
  const [refreshing, setRefreshing] = useState(false);
  const [filters, setFilters] = useState({ status: 'All', category: 'All' });
  const router = useRouter();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // dynamic stats
  const totalDonations = foodItems.length;
  const mealsSaved = foodItems.reduce(
    (acc, cur) => acc + parseInt(cur.quantity.match(/\d+/)?.[0] || 0, 10),
    0,
  );
  const activeRequests = foodItems.filter(i => i.status === 'Reserved').length;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  }, [foodItems]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setFoodItems(prev => [...prev].sort(() => Math.random() - 0.5));
      setRefreshing(false);
    }, 1200);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available':
        return '#4CAF50';
      case 'Reserved':
        return '#FFA726';
      case 'Accepted':
        return '#1976D2';
      case 'Collected':
        return '#2196F3';
      default:
        return '#666';
    }
  };

  const handleDeleteItem = (id) => {
    Alert.alert(
      'Remove Food Item',
      'Are you sure you want to remove this food item?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () =>
            setFoodItems(prev => prev.filter(item => item.id !== id)),
        },
      ],
    );
  };

  const handleAccept = (id) => {
    setFoodItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, status: 'Accepted' } : item,
      ),
    );
    Alert.alert('Request Accepted', 'You have accepted this pickup request.');
  };

  const togglePriority = (id) => {
    setFoodItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, priority: !item.priority } : item,
      ),
    );
  };

  const togglePromoted = (id) => {
    setFoodItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, promoted: !item.promoted } : item,
      ),
    );
  };

  const filteredItems = foodItems.filter(item => {
    const byStatus =
      filters.status === 'All' || item.status === filters.status;
    const byCat =
      filters.category === 'All' || item.category === filters.category;
    return byStatus && byCat;
  });

  const StatsCard = ({ icon, value, label, color }) => (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: color }]}>
        <Ionicons name={icon} size={22} color="#FFF" />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  const FoodCard = ({ item, index }) => {
    const [imgError, setImgError] = useState(false);
    const fb = generateFallback(item.name);

    return (
      <Animated.View
        style={[
          styles.foodCard,
          {
            transform: [{ scale: scaleAnim }],
            borderLeftWidth: item.priority ? 4 : 0,
            borderLeftColor: item.priority ? '#FF6B6B' : 'transparent',
          },
        ]}
      >
        <View style={styles.indexBadge}>
          <Text style={styles.indexText}>{index + 1}</Text>
        </View>

        <View style={styles.imageWrapper}>
          {item.image && !imgError ? (
            <Image
              source={{ uri: item.image }}
              style={styles.foodImage}
              defaultSource={FALLBACK_FOOD_PNG}
              onError={() => setImgError(true)}
            />
          ) : (
            <View
              style={[
                styles.fallbackBox,
                { backgroundColor: fb.bgColor },
              ]}
            >
              <Text style={styles.fallbackText}>{fb.initials}</Text>
            </View>
          )}

          {item.promoted && (
            <View style={styles.promotedBadge}>
              <Ionicons name="star" size={16} color="#FFD700" />
            </View>
          )}
        </View>

        <View style={styles.foodDetails}>
          <View style={styles.foodHeader}>
            <Text style={styles.foodName} numberOfLines={1}>
              {item.name}
            </Text>
            <TouchableOpacity onPress={() => handleDeleteItem(item.id)}>
              <Ionicons name="close-circle" size={22} color="#FF6B6B" />
            </TouchableOpacity>
          </View>

          <Text style={styles.foodQuantity}>{item.quantity}</Text>
          <Text style={styles.locationText}>{item.location}</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={14} color="#666" />
              <Text style={styles.metaText}>{item.added}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="hourglass-outline" size={14} color="#666" />
              <Text style={styles.metaText}>{item.expiry} left</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons
                name={item.category === 'Vegan' ? 'leaf-outline' : 'pizza-outline'}
                size={14}
                color="#666"
              />
              <Text style={styles.metaText}>{item.category}</Text>
            </View>
          </View>

          <View style={styles.footerRow}>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: getStatusColor(item.status) + '22' },
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  { color: getStatusColor(item.status) },
                ]}
              >
                {item.status}
              </Text>
            </View>

            <View style={styles.requestsBadge}>
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={16}
                color="#666"
              />
              <Text style={styles.requestsText}>{item.requests} req</Text>
            </View>

            {item.status === 'Reserved' && (
              <TouchableOpacity
                style={styles.acceptBtn}
                onPress={() => handleAccept(item.id)}
              >
                <Ionicons name="checkmark-circle" size={18} color="#FFF" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.sideToggles}>
          <TouchableOpacity
            style={styles.toggleBtn}
            onPress={() => togglePriority(item.id)}
          >
            <Ionicons
              name={item.priority ? 'flame' : 'flame-outline'}
              size={18}
              color={item.priority ? '#FF6B6B' : '#999'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.toggleBtn}
            onPress={() => togglePromoted(item.id)}
          >
            <Ionicons
              name={item.promoted ? 'star' : 'star-outline'}
              size={18}
              color={item.promoted ? '#FFD700' : '#999'}
            />
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  };

  const ListHeader = () => (
    <View>
      {/* Top header + stats */}
      <View style={styles.header}>
        <Text style={styles.welcomeText}>GreenLeaf Eatery</Text>
        <Text style={styles.subtitle}>Your food donation impact</Text>

        <View style={styles.statsRow}>
          <StatsCard
            icon="fast-food-outline"
            value={totalDonations}
            label="Active Listings"
            color="#4CAF50"
          />
          <StatsCard
            icon="restaurant-outline"
            value={mealsSaved}
            label="Meals Ready"
            color="#2196F3"
          />
          <StatsCard
            icon="notifications-outline"
            value={activeRequests}
            label="Pending Requests"
            color="#FFA726"
          />
        </View>
      </View>

      {/* Quick actions */}
      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => router.push('/add-food')}
        >
          <Ionicons name="add-circle-outline" size={22} color="#4CAF50" />
          <Text style={styles.actionText}>Add Food</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() =>
            setFilters(prev => ({
              ...prev,
              status: prev.status === 'Reserved' ? 'All' : 'Reserved',
            }))
          }
        >
          <Ionicons name="filter" size={22} color="#1976D2" />
          <Text style={styles.actionText}>
            {filters.status === 'Reserved' ? 'Clear Filter' : 'Only Reserved'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* List title */}
      <View style={styles.listHeaderRow}>
        <Text style={styles.sectionTitle}>
          Current Listings ({filteredItems.length})
        </Text>
      </View>
    </View>
  );

  const ListEmpty = () => (
    <View style={styles.emptyState}>
      <Ionicons name="fast-food-outline" size={72} color="#CCC" />
      <Text style={styles.emptyTitle}>No active food listings</Text>
      <Text style={styles.emptySubtitle}>
        Add a new donation to see it here.
      </Text>
      <TouchableOpacity
        style={styles.emptyBtn}
        onPress={() => router.push('/add-food')}
      >
        <Text style={styles.emptyBtnText}>Add Food Donation</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Restaurant Dashboard',
          headerStyle: { backgroundColor: '#F8F9FA' },
          headerTintColor: '#2E7D32',
          headerRight: () => (
            <TouchableOpacity
              onPress={() => router.push('/profile')}
              style={{ padding: 4 }}
            >
              <Ionicons name="person-circle-outline" size={26} color="#2E7D32" />
            </TouchableOpacity>
          ),
        }}
      />

      {/* Single FlatList – no ScrollView wrapper */}
      <FlatList
        data={filteredItems}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => <FoodCard item={item} index={index} />}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },

  header: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2E7D32',
    marginBottom: 4,
  },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 16 },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: { alignItems: 'center', flex: 1 },
  statIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  statValue: { fontSize: 18, fontWeight: '700', color: '#333' },
  statLabel: { fontSize: 12, color: '#666' },

  actionsRow: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  actionText: { fontSize: 13, fontWeight: '600', color: '#333' },

  listHeaderRow: {
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#333' },

  foodCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
  },
  indexBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  indexText: { fontSize: 10, fontWeight: '700', color: '#666' },

  imageWrapper: { marginRight: 12 },
  foodImage: { width: 72, height: 72, borderRadius: 12 },
  fallbackBox: {
    width: 72,
    height: 72,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackText: { fontSize: 22, fontWeight: '700', color: '#FFF' },
  promotedBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 2,
  },

  foodDetails: { flex: 1 },
  foodHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  foodName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    flexShrink: 1,
    marginRight: 8,
  },
  foodQuantity: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
    marginTop: 2,
  },
  locationText: { fontSize: 12, color: '#888', marginTop: 2 },

  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 6,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
    marginBottom: 2,
  },
  metaText: { marginLeft: 4, fontSize: 11, color: '#555' },

  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusText: { fontSize: 12, fontWeight: '700' },
  requestsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
  },
  requestsText: {
    fontSize: 12,
    color: '#555',
    marginLeft: 4,
    fontWeight: '600',
  },
  acceptBtn: {
    marginLeft: 'auto',
    backgroundColor: '#1976D2',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  sideToggles: {
    justifyContent: 'space-between',
    marginLeft: 6,
  },
  toggleBtn: {
    padding: 4,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.8)',
  },

  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#999', marginTop: 12 },
  emptySubtitle: {
    fontSize: 13,
    color: '#AAA',
    marginTop: 4,
    textAlign: 'center',
  },
  emptyBtn: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: 16,
  },
  emptyBtnText: { color: '#FFF', fontWeight: '700' },
});

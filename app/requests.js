// app/requests.js
import { Stack, useRouter } from 'expo-router';
import { 
  View, Text, FlatList, StyleSheet, TouchableOpacity, 
  ScrollView, RefreshControl 
} from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

const mockRequests = [
  {
    id: '1',
    food: 'Vegetable Biryani',
    status: 'Pending',
    restaurant: 'GreenLeaf Eatery',
    quantity: '4 servings',
    requestTime: '2 hours ago',
    ngo: 'Hope Foundation',
    estimatedPickup: '30-45 mins',
  },
  {
    id: '2',
    food: 'Fresh Fruit Salad Bowls',
    status: 'Approved',
    restaurant: 'Nature Cafe',
    quantity: '6 bowls',
    requestTime: '1 hour ago',
    ngo: 'Food Rescue',
    estimatedPickup: '15-30 mins',
  },
  {
    id: '3',
    food: 'Creamy Alfredo Pasta',
    status: 'Completed',
    restaurant: 'Italian Corner',
    quantity: '3 trays',
    requestTime: '5 hours ago',
    ngo: 'Community Kitchen',
    estimatedPickup: 'Completed',
  },
  {
    id: '4',
    food: 'Fresh Baked Croissants',
    status: 'Rejected',
    restaurant: 'Paris Bakery',
    quantity: '12 pieces',
    requestTime: '3 hours ago',
    ngo: 'Homeless Shelter',
    estimatedPickup: 'N/A',
  },
];

export default function RequestsScreen() {
  const [requests, setRequests] = useState(mockRequests);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('All');
  const router = useRouter();

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return '#FFA726';
      case 'Approved': return '#4CAF50';
      case 'Completed': return '#1565C0';
      case 'Rejected': return '#E53935';
      default: return '#777';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending': return 'time';
      case 'Approved': return 'checkmark-circle';
      case 'Completed': return 'checkmark-done';
      case 'Rejected': return 'close-circle';
      default: return 'help-circle';
    }
  };

  const filteredRequests = filter === 'All'
    ? requests
    : requests.filter(req => req.status === filter);

  const statusCounts = {
    All: requests.length,
    Pending: requests.filter(r => r.status === 'Pending').length,
    Approved: requests.filter(r => r.status === 'Approved').length,
    Completed: requests.filter(r => r.status === 'Completed').length,
  };

  const StatusFilter = ({ status, count, isActive, onPress }) => (
    <TouchableOpacity 
      style={[styles.filterChip, isActive && styles.filterChipActive]}
      onPress={onPress}
    >
      <Text style={[styles.filterText, isActive && styles.filterTextActive]}>
        {status} ({count})
      </Text>
    </TouchableOpacity>
  );

  const handleRequestAction = (id, action) => {
    setRequests(prev =>
      prev.map(r => 
        r.id === id 
          ? { ...r, status: action === 'approve' ? 'Approved' : 'Rejected' }
          : r
      )
    );
  };

  const addRequest = () => {
    const newRequest = {
      id: (requests.length + 1).toString(),
      food: 'New Food Donation',
      status: 'Pending',
      restaurant: 'Unknown Restaurant',
      quantity: 'Unknown',
      requestTime: 'Just now',
      ngo: 'New NGO',
      estimatedPickup: '30 mins',
    };
    setRequests([newRequest, ...requests]);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{ 
          title: 'Food Requests',
          headerStyle: { backgroundColor: '#F8F9FA' },
          headerTintColor: '#2E7D32',
        }} 
      />

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* FILTER ROW */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {Object.entries(statusCounts).map(([status, count]) => (
              <StatusFilter
                key={status}
                status={status}
                count={count}
                isActive={filter === status}
                onPress={() => setFilter(status)}
              />
            ))}
          </ScrollView>
        </View>

        {/* LIST */}
        {filteredRequests.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="document-text" size={70} color="#CCC" />
            <Text style={styles.emptyStateText}>No requests found</Text>
            <Text style={styles.emptyStateSubtext}>
              {filter === 'All' ? 'No requests available.' : `No ${filter.toLowerCase()} requests`}
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredRequests}
            scrollEnabled={false}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View style={styles.requestCard}>
                {/* Top Row */}
                <View style={styles.cardHeader}>
                  <View>
                    <Text style={styles.ngoName}>{item.ngo}</Text>
                    <Text style={styles.requestTime}>{item.requestTime}</Text>
                  </View>

                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '22' }]}>
                    <Ionicons name={getStatusIcon(item.status)} size={16} color={getStatusColor(item.status)} />
                    <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                      {item.status}
                    </Text>
                  </View>
                </View>

                {/* FOOD */}
                <View style={styles.foodInfo}>
                  <Ionicons name="fast-food" size={18} color="#555" />
                  <Text style={styles.foodName}>{item.food}</Text>
                </View>
                <Text style={styles.quantity}>{item.quantity}</Text>
                <Text style={styles.restaurant}>From {item.restaurant}</Text>

                {/* PICKUP */}
                <View style={styles.pickupInfo}>
                  <Ionicons name="time-outline" size={14} color="#777" />
                  <Text style={styles.pickupText}>
                    {item.status === 'Completed' ? 'Picked up' : 'Estimated pickup'}: {item.estimatedPickup}
                  </Text>
                </View>

                {/* ACTIONS */}
                {item.status === 'Pending' && (
                  <View style={styles.actionButtons}>
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.approveButton]}
                      onPress={() => handleRequestAction(item.id, 'approve')}
                    >
                      <Ionicons name="checkmark" size={16} color="#FFF" />
                      <Text style={styles.actionText}>Approve</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                      style={[styles.actionButton, styles.rejectButton]}
                      onPress={() => handleRequestAction(item.id, 'reject')}
                    >
                      <Ionicons name="close" size={16} color="#FFF" />
                      <Text style={styles.actionText}>Reject</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            )}
          />
        )}
      </ScrollView>

      {/* FLOATING ADD BUTTON */}
      <TouchableOpacity style={styles.fab} onPress={addRequest}>
        <Ionicons name="add" size={32} color="#FFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },

  filterContainer: { padding: 16, backgroundColor: '#FFF' },

  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
    marginRight: 10,
    backgroundColor: '#EDEDED',
  },
  filterChipActive: { backgroundColor: '#4CAF50' },
  filterText: { color: '#555', fontWeight: '600' },
  filterTextActive: { color: '#FFF' },

  emptyState: { alignItems: 'center', paddingVertical: 80 },
  emptyStateText: { fontSize: 18, marginTop: 12, fontWeight: '600', color: '#666' },
  emptyStateSubtext: { fontSize: 14, color: '#999', marginTop: 4 },

  requestCard: {
    backgroundColor: '#FFF',
    margin: 16,
    padding: 18,
    borderRadius: 14,
    elevation: 3,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  ngoName: { fontSize: 16, fontWeight: '700', color: '#333' },
  requestTime: { fontSize: 12, color: '#777' },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  statusText: { marginLeft: 4, fontWeight: '600' },

  foodInfo: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  foodName: { fontSize: 17, fontWeight: '600', marginLeft: 8 },
  quantity: { fontSize: 14, color: '#666', marginLeft: 26, marginTop: 4 },

  restaurant: { marginLeft: 26, marginTop: 4, color: '#4CAF50', fontSize: 14 },

  pickupInfo: { flexDirection: 'row', marginTop: 10 },
  pickupText: { marginLeft: 5, color: '#777', fontSize: 12 },

  actionButtons: { flexDirection: 'row', marginTop: 14 },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    padding: 10,
    borderRadius: 6,
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  approveButton: { backgroundColor: '#4CAF50' },
  rejectButton: { backgroundColor: '#E53935' },
  actionText: { color: '#FFF', fontWeight: '700', marginLeft: 6 },

  fab: {
    position: 'absolute',
    bottom: 26,
    right: 26,
    backgroundColor: '#2E7D32',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },
});
